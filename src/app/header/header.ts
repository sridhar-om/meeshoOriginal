import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { CartService } from '../cart.service';
import { AuthService } from '../auth.service';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule, Navbar, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  public cartService = inject(CartService);
  public authService = inject(AuthService);
  private productService = inject(ProductService);
  private router = inject(Router);

  searchQuery = '';

  onSearch(): void {
    this.productService.setSearchQuery(this.searchQuery);
    if (this.router.url !== '/') {
      this.router.navigate(['/']);
    }
  }

  onSearchInput(): void {
    this.productService.setSearchQuery(this.searchQuery);
  }

  logout(): void {
    this.authService.logout();
  }
}
