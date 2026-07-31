import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService, CartItem } from '../cart.service';
import { Product, getCategoryFallbackImage } from '../product.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  public cartService = inject(CartService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  isOrderPlaced = false;
  toastMessage = '';
  showToast = false;

  showRemoveModal = false;
  itemToRemove: CartItem | null = null;

  onImageError(event: Event, p: Product): void {
    const target = event.target as HTMLImageElement;
    const fallback = getCategoryFallbackImage(p.category, p.name);
    if (target && target.src !== fallback) {
      target.src = fallback;
      p.image = fallback;
    }
  }

  get hasStockExceeded(): boolean {
    return this.cartService.cartItems().some(item => this.isItemStockExceeded(item));
  }

  isItemStockExceeded(item: CartItem): boolean {
    const stock = item.product.stock;
    return stock !== undefined && stock !== null && item.quantity > stock;
  }

  increment(item: CartItem) {
    const stock = item.product.stock;
    if (stock !== undefined && stock !== null && item.quantity >= stock) {
      this.triggerToast(`Cannot select more than available stock (${stock} units) for ${item.product.name}.`);
      return;
    }
    this.cartService.updateQuantity(item.id, item.quantity + 1);
  }

  decrement(item: CartItem) {
    this.cartService.updateQuantity(item.id, item.quantity - 1);
  }

  openRemoveModal(item: CartItem) {
    this.itemToRemove = item;
    this.showRemoveModal = true;
    this.cdr.detectChanges();
  }

  closeRemoveModal() {
    this.showRemoveModal = false;
    this.itemToRemove = null;
    this.cdr.detectChanges();
  }

  confirmRemove() {
    if (this.itemToRemove) {
      const itemName = this.itemToRemove.product.name;
      this.cartService.removeFromCart(this.itemToRemove.id);
      this.triggerToast(`${itemName} removed from cart.`);
    }
    this.closeRemoveModal();
  }

  showPlaceOrderModal = false;

  openPlaceOrderModal() {
    if (this.hasStockExceeded) {
      const exceededItem = this.cartService.cartItems().find(item => this.isItemStockExceeded(item));
      const msg = exceededItem
        ? `Cannot place order: Quantity for ${exceededItem.product.name} exceeds available stock (${exceededItem.product.stock} units).`
        : 'Cannot place order: Quantity of some products exceeds available stock.';
      this.triggerToast(msg);
      return;
    }
    this.showPlaceOrderModal = true;
    this.cdr.detectChanges();
  }

  closePlaceOrderModal() {
    this.showPlaceOrderModal = false;
    this.cdr.detectChanges();
  }

  confirmPlaceOrder() {
    this.isOrderPlaced = true;
    this.cartService.placeOrder();
    this.triggerToast('Order placed successfully!');
    this.closePlaceOrderModal();
  }

  continueShopping() {
    this.router.navigate(['/']);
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
