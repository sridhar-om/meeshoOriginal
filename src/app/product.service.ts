import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../environment/environment';
import { Productsmaster } from './services/productsmaster';

export interface Product {
  id: number;
  name: string;
  image: string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  ratingCount: number;
  freeDelivery: boolean;
  badge?: string;
  sponsored?: boolean;
  description?: string;
  category?: string;
  stock?: number;
}

export interface MappedProductData {
  id: number;
  productName: string;
  category: string;
  brand: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
}

export function getCategoryFallbackImage(category?: string, name?: string): string {
  const cat = (category || '').toLowerCase();
  const lowerName = (name || '').toLowerCase();

  if (cat === 'beauty' || lowerName.includes('beauty') || lowerName.includes('coffee') || lowerName.includes('cream') || lowerName.includes('lotion')) {
    return 'images/Beauty.webp';
  } else if (cat === 'footwear' || lowerName.includes('footwear') || lowerName.includes('flip flop') || lowerName.includes('shoe') || lowerName.includes('slipper') || lowerName.includes('sandal')) {
    return 'images/FootWear.webp';
  } else if (cat === 'home decor' || lowerName.includes('home') || lowerName.includes('decor') || lowerName.includes('bag') || lowerName.includes('whey') || lowerName.includes('protein') || lowerName.includes('supplement') || lowerName.includes('op')) {
    return 'images/HomeDecor.webp';
  } else if (cat === 'men wear' || lowerName.includes('men') || lowerName.includes('tshirt') || lowerName.includes('t-shirt') || lowerName.includes('shirt') || lowerName.includes('pant') || lowerName.includes('jeans')) {
    return 'images/MensWear.webp';
  } else if (cat === 'sarees' || lowerName.includes('saree') || lowerName.includes('pattu') || lowerName.includes('silk') || lowerName.includes('kurti') || lowerName.includes('ethnic')) {
    return 'images/sarees.webp';
  } else if (cat === 'mobiles' || lowerName.includes('mobiles') || lowerName.includes('mobile') || lowerName.includes('phone') || lowerName.includes('realme') || lowerName.includes('iphone') || lowerName.includes('samsung') || lowerName.includes('oneplus')) {
    return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80';
  } else if (cat === 'electronics' || lowerName.includes('electronics') || lowerName.includes('headphone') || lowerName.includes('headset') || lowerName.includes('earphone') || lowerName.includes('laptop') || lowerName.includes('audio') || lowerName.includes('gadget')) {
    return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1170&auto=format&fit=crop';
  }
  return 'images/EthnicWear.webp';
}

export function getConsistentProductData(item: any): MappedProductData {
  const id = Number(item.id ?? item.Id ?? item.productId ?? item.ProductId ?? item.mProductId ?? item.MProductId ?? item.userId ?? item.UserId ?? 0);
  const productName = String(item.productName ?? item.ProductName ?? item.name ?? item.Name ?? '').trim();
  const category = String(item.category ?? item.Category ?? '').trim();
  const brand = String((item.brand ?? item.Brand ?? category) || 'Meesho Seller').trim();
  const description = String(item.description ?? item.Description ?? '').trim();
  const price = Number(item.price ?? item.Price ?? 0);
  const stock = Number(item.stock ?? item.Stock ?? item.quantity ?? item.Quantity ?? 0);

  let rawUrl = item.imageUrl ?? item.ImageUrl ?? item.image ?? item.Image;
  let imageUrl = String(rawUrl || '').trim();
  if (imageUrl === 'null' || imageUrl === 'undefined') {
    imageUrl = '';
  }

  if (!imageUrl) {
    imageUrl = getCategoryFallbackImage(category, productName);
  }

  return {
    id,
    productName,
    category,
    brand,
    description,
    price,
    stock,
    imageUrl
  };
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private productsMaster = inject(Productsmaster);
  private api = `${environment.apiUrl}/MUsers`;

  private productsCache: Product[] = [];
  private fallbackProducts: Product[] = [];

  private searchQuerySignal = signal<string>('');
  public searchQuery = this.searchQuerySignal.asReadonly();

  setSearchQuery(query: string): void {
    this.searchQuerySignal.set(query || '');
  }

  fetchProducts(forceRefresh: boolean = false): Observable<Product[]> {
    if (!forceRefresh && this.productsCache.length > 0) {
      return of(this.productsCache);
    }
    return this.productsMaster.getProducts().pipe(
      map(data => {
        const list = Array.isArray(data) ? data : (data?.data || data?.result || []);
        if (!list || list.length === 0) {
          return this.fallbackProducts;
        }
        const mapped = list.map((item: any) => this.mapToProduct(item));
        this.productsCache = mapped;
        return mapped;
      }),
      catchError(err => {
        console.error('Error fetching products from DB:', err);
        return of(this.productsCache.length > 0 ? this.productsCache : this.fallbackProducts);
      })
    );
  }

  clearCache(): void {
    this.productsCache = [];
  }

  getProducts(): Product[] {
    return this.productsCache.length > 0 ? this.productsCache : this.fallbackProducts;
  }

  getProductById(id: number): Observable<Product | undefined> {
    const cached = this.productsCache.find(p => p.id === id);
    if (cached) {
      return of(cached);
    }

    return this.http.get<any>(`${this.api}/GetProduct/${id}`).pipe(
      map(data => {
        if (data) {
          return this.mapToProduct(data);
        }
        return this.getProducts().find(p => p.id === id);
      }),
      catchError(() => {
        return this.fetchProducts().pipe(
          map(prods => prods.find(p => p.id === id))
        );
      })
    );
  }

  private mapToProduct(item: any): Product {
    const data = getConsistentProductData(item);
    const price = data.price;
    const originalPrice = Number(item.originalPrice ?? item.OriginalPrice ?? (price > 0 ? Math.round(price * 1.4) : 999));
    const discount = Number(item.discount ?? item.Discount ?? (price > 0 ? Math.round(((originalPrice - price) / originalPrice) * 100) : 25));
    const rating = Number(item.rating ?? item.Rating ?? 4.2);
    const ratingCount = Number(item.ratingCount ?? item.RatingCount ?? 1250);
    const freeDelivery = Boolean(item.freeDelivery ?? item.FreeDelivery ?? true);
    const badge = item.badge ?? item.Badge ?? (price < 500 ? 'Super Saver' : undefined);
    const sponsored = Boolean(item.sponsored ?? item.Sponsored ?? false);

    return {
      id: data.id,
      name: data.productName,
      image: data.imageUrl,
      brand: data.brand,
      price,
      originalPrice,
      discount,
      rating,
      ratingCount,
      freeDelivery,
      badge,
      sponsored,
      description: data.description,
      category: data.category,
      stock: data.stock
    };
  }

  getSlug(name: string): string {
    return (name || 'product')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
}
