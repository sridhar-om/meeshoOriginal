import { Component, OnInit, inject } from '@angular/core';
import { Products } from '../products/products';
import { Filters } from '../filters/filters';
import { SareeProduct, SareesFilters } from '../sarees-filters';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sarees',
  imports: [Products, Filters, RouterLink, CommonModule],
  templateUrl: './sarees.html',
  styleUrl: './sarees.css',
})
export class Sarees implements OnInit {
  private sareeService = inject(SareesFilters);

  totalResults = 120;
  currentPage = 1;
  pageSize = 20;

  saree: SareeProduct[] = [];

  ngOnInit() {
    this.saree = this.sareeService.getProducts();
  }

  get totalPages(): number {
    return Math.ceil(this.totalResults / this.pageSize);
  }

  get pages(): number[] {
    const total = this.totalPages;
    const cur = this.currentPage;
    const pages: number[] = [];
    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      if (cur > 3) pages.push(-1);
      for (let i = Math.max(2, cur - 1); i <= Math.min(total - 1, cur + 1); i++) pages.push(i);
      if (cur < total - 2) pages.push(-1);
      pages.push(total);
    }
    return pages;
  }

  goPage(p: number): void {
    if (p < 1 || p > this.totalPages) return;
    this.currentPage = p;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  wishlist = new Set<number>();

  toggleWishlist(id: number, e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.wishlist.has(id) ? this.wishlist.delete(id) : this.wishlist.add(id);
  }

  getSlug(name: string): string {
    return this.sareeService.getSlug(name);
  }

  getStars(rating: number): { full: number[]; half: boolean; empty: number[] } {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return { full: Array(full).fill(0), half, empty: Array(empty).fill(0) };
  }

  formatCount(n: number): string {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }
}
