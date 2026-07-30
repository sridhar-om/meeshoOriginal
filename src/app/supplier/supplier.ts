import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productsmaster } from '../services/productsmaster';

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

  categories = ['Electronics', 'Ethnic Wear', 'Sarees', 'Men Wear', 'Home Decor', 'Beauty', 'Footwear'];

  constructor(private productService: Productsmaster) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data: any) => {
        console.log('Backend response from GetAllProducts:', data);
        // Map response to handle potential PascalCase or camelCase backend fields & primary keys
        const list = Array.isArray(data) ? data : (data?.data || data?.result || []);
        this.products = list.map((item: any) => ({
          id: item.id ?? item.Id ?? item.productId ?? item.ProductId ?? item.mProductId ?? item.MProductId ?? item.userId ?? item.UserId ?? 0,
          productName: item.productName ?? item.ProductName ?? item.name ?? item.Name ?? '',
          category: item.category ?? item.Category ?? 'Electronics',
          description: item.description ?? item.Description ?? '',
          price: item.price ?? item.Price ?? 0,
          stock: item.stock ?? item.Stock ?? item.quantity ?? item.Quantity ?? 0,
          imageUrl: item.imageUrl ?? item.ImageUrl ?? item.image ?? item.Image ?? ''
        }));
      },
      error: (err) => {
        console.error('Error loading products from database:', err);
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
      const matchesCategory = this.selectedCategory === 'All' || cat === this.selectedCategory;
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
      price: 0,
      stock: 0,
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
  }

  saveProduct(): void {
    if (!this.formData.productName.trim()) {
      alert('Please enter a Product Name.');
      return;
    }
    if (this.formData.price < 0 || this.formData.stock < 0) {
      alert('Price and Stock cannot be negative.');
      return;
    }

    if (!this.formData.imageUrl.trim()) {
      this.formData.imageUrl = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80';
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
          this.loadProducts();
        },
        error: (err) => {
          console.log('Update backend response:', err);
          this.loadProducts();
        }
      });
    } else {
      // Add Product
      this.triggerToast('Adding product...');
      const { id, ...newProduct } = updatedForm;

      this.productService.addProduct(newProduct).subscribe({
        next: () => {
          this.triggerToast('Product added successfully!');
          this.loadProducts();
        },
        error: (err) => {
          console.log('Add backend response:', err);
          this.loadProducts();
        }
      });
    }
  }

  deleteProduct(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      // Optimistically remove from list immediately
      this.products = this.products.filter(p => p.id !== id);
      this.triggerToast('Product deleted successfully!');

      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (err) => {
          console.log('Delete backend response:', err);
          this.loadProducts();
        }
      });
    }
  }



  triggerToast(msg: string): void {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}

