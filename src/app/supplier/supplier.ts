import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productsmaster } from '../services/productsmaster';
import { ProductService, getConsistentProductData, getCategoryFallbackImage } from '../product.service';

export interface SupplierProduct {
  id: number;
  productName: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
}

@Component({
  selector: 'app-supplier',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supplier.html',
  styleUrl: './supplier.css'
})
export class Supplier implements OnInit {
  products: SupplierProduct[] = [];
  isLoading = true;
  
  // Search & Filter
  searchTerm = '';
  selectedCategory = 'All';

  // Modal state
  showModal = false;
  isEditMode = false;
  editingId: number | null = null;

  // Form Model
  formData: SupplierProduct = {
    id: 0,
    productName: '',
    category: 'Electronics',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: ''
  };

  // Toast / Notification
  toastMessage = '';
  showToast = false;

  categories = ['Electronics', 'Ethnic Wear', 'Sarees', 'Men Wear', 'Home Decor', 'Beauty', 'Footwear', 'Mobiles'];

  constructor(
    private productService: Productsmaster,
    private appProductService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts(true);
  }

  private sanitizeImageUrl(rawUrl: any): string {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed || trimmed === 'null' || trimmed === 'undefined') {
      return '';
    }
    return trimmed;
  }

  onImageError(event: Event, product: SupplierProduct): void {
    const target = event.target as HTMLImageElement;
    const fallback = getCategoryFallbackImage(product.category, product.productName);
    if (target && target.src !== fallback) {
      target.src = fallback;
      product.imageUrl = fallback;
    }
  }

  loadProducts(showLoading: boolean = true): void {
    if (showLoading) {
      this.isLoading = true;
      this.cdr.detectChanges();
    }
    this.productService.getProducts().subscribe({
      next: (data: any) => {
        console.log('Backend response from GetAllProducts:', data);
        const list = Array.isArray(data) ? data : (data?.data || data?.result || []);
        this.products = list.map((item: any) => {
          const mapped = getConsistentProductData(item);
          return {
            id: mapped.id,
            productName: mapped.productName,
            category: mapped.category,
            description: mapped.description,
            price: mapped.price,
            stock: mapped.stock,
            imageUrl: mapped.imageUrl
          };
        });
        this.isLoading = false;
        // Force immediate Angular view refresh so UI reflects products without delay
        this.cdr.detectChanges();
        // Invalidate main storefront product cache so changes reflect app-wide
        this.appProductService.clearCache();
      },
      error: (err) => {
        console.error('Error loading products from database:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
        this.triggerToast('Error connecting to backend database.');
      }
    });
  }

  get filteredProducts(): SupplierProduct[] {
    return this.products.filter(p => {
      const name = p.productName || '';
      const desc = p.description || '';
      const cat = p.category || '';
      const matchesSearch = name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            desc.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            cat.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || cat.toLowerCase() === this.selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.editingId = null;
    this.formData = {
      id: 0,
      productName: '',
      category: 'Electronics',
      description: '',
      price: 1,
      stock: 1,
      imageUrl: ''
    };
    this.showModal = true;
  }

  openEditModal(product: SupplierProduct): void {
    this.isEditMode = true;
    this.editingId = product.id;
    this.formData = { ...product };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.cdr.detectChanges();
  }

  saveProduct(): void {
    if (!this.formData.productName.trim()) {
      this.triggerToast('Please enter a Product Name.');
      return;
    }
    if (this.formData.price < 1 || this.formData.stock < 1) {
      this.triggerToast('Price and Quantity must be at least 1.');
      return;
    }

    const isEdit = this.isEditMode;
    const currentId = this.editingId;
    const updatedForm = { ...this.formData };

    // 1. Immediately close the modal so the UI never freezes or remains stuck
    this.closeModal();

    if (isEdit && currentId !== null) {
      // 2. Optimistically update local array for instant visual feedback
      const index = this.products.findIndex(p => p.id === currentId);
      if (index !== -1) {
        this.products[index] = { ...updatedForm, id: currentId };
      }
      this.cdr.detectChanges();
      this.triggerToast('Product updated successfully!');

      const payload = {
        ...updatedForm,
        id: currentId,
        productId: currentId,
        Id: currentId,
        ProductId: currentId
      };

      // 3. Perform backend API sync in background
      this.productService.updateProduct(currentId, payload).subscribe({
        next: () => {
          this.loadProducts(false);
        },
        error: (err) => {
          console.log('Update backend response:', err);
          this.loadProducts(false);
        }
      });
    } else {
      // Add Product: Optimistically insert into local list immediately
      const tempId = Date.now();
      const optimisticProduct: SupplierProduct = {
        ...updatedForm,
        id: tempId
      };
      this.products = [optimisticProduct, ...this.products];
      this.cdr.detectChanges();
      this.triggerToast('Product added successfully!');

      const { id, ...newProduct } = updatedForm;

      this.productService.addProduct(newProduct).subscribe({
        next: () => {
          this.loadProducts(false);
        },
        error: (err) => {
          console.log('Add backend response:', err);
          this.loadProducts(false);
        }
      });
    }
  }

  deleteProduct(id: number, name: string): void {
    // Optimistically remove from list immediately
    this.products = this.products.filter(p => p.id !== id);
    this.cdr.detectChanges();
    this.triggerToast(`Deleted "${name}" successfully!`);

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.loadProducts(false);
      },
      error: (err) => {
        console.log('Delete backend response:', err);
        this.loadProducts(false);
      }
    });
  }

  triggerToast(msg: string): void {
    this.toastMessage = msg;
    this.showToast = true;
    this.cdr.detectChanges();
    setTimeout(() => {
      this.showToast = false;
      this.cdr.detectChanges();
    }, 3000);
  }
}

