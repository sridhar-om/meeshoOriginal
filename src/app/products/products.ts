import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService, Product, getCategoryFallbackImage } from '../product.service';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  public productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  totalResults = 0;
  currentPage = 1;
  pageSize = 20;

  products: Product[] = [];
  isLoading = true;

  get filteredProducts(): Product[] {
    // Only include products with stock/quantity > 0 (exclude 0 quantity items)
    const availableProducts = this.products.filter(p => p.stock === undefined || p.stock === null || p.stock > 0);

    const q = (this.productService.searchQuery() || '').trim().toLowerCase();
    if (!q) {
      return availableProducts;
    }
    return availableProducts.filter(p => {
      const name = (p.name || '').toLowerCase();
      const cat = (p.category || '').toLowerCase();
      const brand = (p.brand || '').toLowerCase();
      const desc = (p.description || '').toLowerCase();
      return name.includes(q) || cat.includes(q) || brand.includes(q) || desc.includes(q);
    });
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.cdr.markForCheck();
    this.productService.fetchProducts().subscribe(prods => {
      this.products = prods;
      this.totalResults = prods.length;
      this.isLoading = false;
      this.cdr.detectChanges();
    });
  }

  onImageError(event: Event, p: Product): void {
    const target = event.target as HTMLImageElement;
    const fallback = getCategoryFallbackImage(p.category, p.name);
    if (target && target.src !== fallback) {
      target.src = fallback;
      p.image = fallback;
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalResults / this.pageSize) || 1;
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
    return this.productService.getSlug(name);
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
