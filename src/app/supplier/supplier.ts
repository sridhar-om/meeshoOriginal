import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
  private readonly STORAGE_KEY = 'meesho_supplier_products';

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

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.products = JSON.parse(stored);
      } else {
        // Initial Default Data featuring user's requested sample
        this.products = [
          {
            id: 1,
            productName: "Laptop",
            category: "Electronics",
            description: "16GB RAM, 512GB SSD",
            price: 64999.99,
            stock: 20,
            imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80"
          },
          {
            id: 2,
            productName: "Floral Embroidered Anarkali Kurta",
            category: "Ethnic Wear",
            description: "Rayon Slub embroidered kurta with dupatta",
            price: 349.00,
            stock: 50,
            imageUrl: "/images/EthnicWear.webp"
          },
          {
            id: 3,
            productName: "Banarasi Silk Saree",
            category: "Sarees",
            description: "Traditional woven design saree with blouse piece",
            price: 899.00,
            stock: 15,
            imageUrl: "/images/sarees.webp"
          }
        ];
        this.saveProducts();
      }
    } catch (e) {
      console.error('Error loading supplier products:', e);
    }
  }

  saveProducts(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.products));
    } catch (e) {
      console.error('Error saving supplier products:', e);
    }
  }

  get filteredProducts(): SupplierProduct[] {
    return this.products.filter(p => {
      const matchesSearch = p.productName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            p.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            p.category.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || p.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.editingId = null;
    this.formData = {
      id: Date.now(),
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

    if (this.isEditMode && this.editingId !== null) {
      const index = this.products.findIndex(p => p.id === this.editingId);
      if (index !== -1) {
        this.products[index] = { ...this.formData };
        this.triggerToast('Product updated successfully!');
      }
    } else {
      const newProduct: SupplierProduct = {
        ...this.formData,
        id: Date.now()
      };
      this.products.unshift(newProduct);
      this.triggerToast('Product added successfully!');
    }

    this.saveProducts();
    this.closeModal();
  }

  deleteProduct(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      this.products = this.products.filter(p => p.id !== id);
      this.saveProducts();
      this.triggerToast('Product deleted successfully!');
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
