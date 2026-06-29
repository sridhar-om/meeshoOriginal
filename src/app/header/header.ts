import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { RouterLink } from "@angular/router";
import { CartService } from '../cart.service';

@Component({
  selector: 'app-header',
  imports: [FormsModule, Navbar, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  public cartService = inject(CartService);
  searchQuery = '';

  onSearch(): void {
    // placeholder
  }
}
