import { Injectable, signal, computed } from '@angular/core';
import { Product } from './product.service';

export interface CartItem {
  id: string; // composed of product.id + '-' + size
  product: Product;
  size: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly STORAGE_KEY = 'meesho_cart';
  
  // Writable signal holding current cart items
  private cartItemsSignal = signal<CartItem[]>(this.loadCart());

  // Exposed read-only signals
  cartItems = this.cartItemsSignal.asReadonly();
  
  cartCount = computed(() => {
    return this.cartItemsSignal().reduce((sum, item) => sum + item.quantity, 0);
  });
  
  cartTotal = computed(() => {
    return this.cartItemsSignal().reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  });

  cartOriginalTotal = computed(() => {
    return this.cartItemsSignal().reduce((sum, item) => sum + (item.product.originalPrice * item.quantity), 0);
  });

  cartSavings = computed(() => {
    return this.cartOriginalTotal() - this.cartTotal();
  });

  private loadCart(): CartItem[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error loading cart from localStorage:', e);
      return [];
    }
  }

  private saveCart(items: CartItem[]) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Error saving cart to localStorage:', e);
    }
  }

  addToCart(product: Product, size: string, quantity: number = 1) {
    const items = [...this.cartItemsSignal()];
    const itemId = `${product.id}-${size}`;
    const existingIndex = items.findIndex(item => item.id === itemId);

    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({
        id: itemId,
        product,
        size,
        quantity
      });
    }

    this.cartItemsSignal.set(items);
    this.saveCart(items);
  }

  removeFromCart(itemId: string) {
    const items = this.cartItemsSignal().filter(item => item.id !== itemId);
    this.cartItemsSignal.set(items);
    this.saveCart(items);
  }

  updateQuantity(itemId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(itemId);
      return;
    }
    const items = this.cartItemsSignal().map(item => {
      if (item.id === itemId) {
        return { ...item, quantity };
      }
      return item;
    });
    this.cartItemsSignal.set(items);
    this.saveCart(items);
  }

  clearCart() {
    this.cartItemsSignal.set([]);
    this.saveCart([]);
  }
}
