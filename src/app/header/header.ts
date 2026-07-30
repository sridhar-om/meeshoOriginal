import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { CartService } from '../cart.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule, Navbar, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  public cartService = inject(CartService);
  public authService = inject(AuthService);
  searchQuery = '';

  onSearch(): void {
    // placeholder
  }

  logout(): void {
    this.authService.logout();
  }
}
