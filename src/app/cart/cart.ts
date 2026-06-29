import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService, CartItem } from '../cart.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  public cartService = inject(CartService);
  private router = inject(Router);

  isOrderPlaced = false;

  increment(item: CartItem) {
    this.cartService.updateQuantity(item.id, item.quantity + 1);
  }

  decrement(item: CartItem) {
    this.cartService.updateQuantity(item.id, item.quantity - 1);
  }

  remove(item: CartItem) {
    if (confirm(`Remove ${item.product.name} from cart?`)) {
      this.cartService.removeFromCart(item.id);
    }
  }

  placeOrder() {
    this.isOrderPlaced = true;
    this.cartService.clearCart();
  }

  continueShopping() {
    this.router.navigate(['/']);
  }
}
