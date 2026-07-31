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

  increment(item: CartItem) {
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

  placeOrder() {
    this.isOrderPlaced = true;
    this.cartService.placeOrder();
    this.triggerToast('Order placed successfully!');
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
