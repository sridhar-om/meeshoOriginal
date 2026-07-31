import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, forkJoin } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product, ProductService, getConsistentProductData } from './product.service';
import { environment } from '../environment/environment';

export interface CartItem {
  id: string; // composed of cartId or product.id + '-' + size
  cartId?: number;
  productId?: number;
  product: Product;
  size: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);
  private productService = inject(ProductService);
  private api = `${environment.apiUrl}/MUsers`;
  private readonly STORAGE_KEY = 'meesho_cart';

  private defaultUserId = 3;

  // Writable signal holding current cart items
  private cartItemsSignal = signal<CartItem[]>(this.loadLocalCart());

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

  constructor() {
    this.loadCartFromDb(this.defaultUserId);
  }

  loadCartFromDb(userId: number = this.defaultUserId): void {
    this.productService.fetchProducts().subscribe(allProducts => {
      this.http.get<any>(`${this.api}/GetCart/${userId}`).subscribe({
        next: (data) => {
          console.log('GetCart API response:', data);
          const list = Array.isArray(data) ? data : (data?.data || data?.result || []);
          if (list && list.length > 0) {
            const mappedItems: CartItem[] = list.map((item: any) => {
              const cartId = item.cartId ?? item.CartId ?? item.id ?? item.Id ?? 0;
              const pId = item.productId ?? item.ProductId ?? item.product?.id ?? item.product?.Id ?? 0;
              const qty = item.quantity ?? item.Quantity ?? 1;
              const size = item.size ?? item.Size ?? 'Free Size';

              const targetId = pId || cartId;
              const foundInCache = allProducts.find(p => p.id === targetId);

              let productObj: Product;
              if (foundInCache) {
                productObj = { ...foundInCache };
              } else {
                const mapped = getConsistentProductData(item);
                const price = mapped.price > 0 ? mapped.price : Number(item.price ?? item.Price ?? 0);
                const origPrice = Number(item.originalPrice ?? item.OriginalPrice ?? (price > 0 ? Math.round(price * 1.4) : 999));

                productObj = {
                  id: targetId,
                  name: mapped.productName || String(item.productName ?? item.ProductName ?? 'Product').trim(),
                  image: mapped.imageUrl,
                  brand: mapped.brand || String(item.brand ?? item.Brand ?? 'Meesho Seller').trim(),
                  price,
                  originalPrice: origPrice,
                  discount: Math.round(((origPrice - price) / origPrice) * 100) || 0,
                  rating: 4.2,
                  ratingCount: 1250,
                  freeDelivery: true,
                  category: mapped.category
                };
              }

              return {
                id: `${cartId || pId}-${size}`,
                cartId,
                productId: pId,
                product: productObj,
                size,
                quantity: qty
              };
            });

            this.cartItemsSignal.set(mappedItems);
            this.saveLocalCart(mappedItems);
          } else {
            this.cartItemsSignal.set([]);
            this.saveLocalCart([]);
          }
        },
        error: (err) => {
          console.error('Error fetching cart from DB:', err);
        }
      });
    });
  }

  private loadLocalCart(): CartItem[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error loading cart from localStorage:', e);
      return [];
    }
  }

  private saveLocalCart(items: CartItem[]) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Error saving cart to localStorage:', e);
    }
  }

  addToCart(product: Product, size: string, quantity: number = 1, userId: number = this.defaultUserId) {
    const items = [...this.cartItemsSignal()];
    const itemId = `${product.id}-${size}`;
    const existingIndex = items.findIndex(item => item.id === itemId || item.product.id === product.id);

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
    this.saveLocalCart(items);

    const payload = {
      userId,
      productId: product.id,
      quantity,
      size,
      price: product.price,
      productName: product.name,
      imageUrl: product.image
    };

    this.http.post(`${this.api}/AddToCart`, payload, { responseType: 'text' }).subscribe({
      next: () => this.loadCartFromDb(userId),
      error: (err) => {
        console.log('AddToCart DB sync finish:', err);
        this.loadCartFromDb(userId);
      }
    });
  }

  removeFromCart(itemId: string, userId: number = this.defaultUserId) {
    const targetItem = this.cartItemsSignal().find(item => item.id === itemId);
    const cartId = targetItem?.cartId || targetItem?.productId || targetItem?.product.id || 0;

    const items = this.cartItemsSignal().filter(item => item.id !== itemId);
    this.cartItemsSignal.set(items);
    this.saveLocalCart(items);

    if (cartId) {
      this.http.delete(`${this.api}/DeleteCart/${cartId}`, { responseType: 'text' }).subscribe({
        next: () => this.loadCartFromDb(userId),
        error: (err) => {
          console.log('DeleteCart DB sync finish:', err);
          this.loadCartFromDb(userId);
        }
      });
    }
  }

  updateQuantity(itemId: string, quantity: number, userId: number = this.defaultUserId) {
    if (quantity <= 0) {
      this.removeFromCart(itemId, userId);
      return;
    }

    const targetItem = this.cartItemsSignal().find(item => item.id === itemId);
    const cartId = targetItem?.cartId || targetItem?.productId || targetItem?.product.id || 0;

    const items = this.cartItemsSignal().map(item => {
      if (item.id === itemId) {
        return { ...item, quantity };
      }
      return item;
    });

    this.cartItemsSignal.set(items);
    this.saveLocalCart(items);

    if (cartId) {
      const payload = {
        cartId,
        id: cartId,
        quantity,
        userId
      };
      this.http.put(`${this.api}/UpdateCart/${cartId}`, payload, { responseType: 'text' }).subscribe({
        next: () => this.loadCartFromDb(userId),
        error: (err) => {
          console.log('UpdateCart DB sync finish:', err);
          this.loadCartFromDb(userId);
        }
      });
    }
  }

  clearCart(userId: number = this.defaultUserId) {
    this.cartItemsSignal.set([]);
    this.saveLocalCart([]);

    this.http.delete(`${this.api}/ClearCart/${userId}`, { responseType: 'text' }).subscribe({
      next: () => this.loadCartFromDb(userId),
      error: (err) => {
        console.log('ClearCart DB sync finish:', err);
      }
    });
  }

  placeOrder(userId: number = this.defaultUserId): void {
    const items = this.cartItemsSignal();
    if (!items || items.length === 0) {
      this.clearCart(userId);
      return;
    }

    const payload = {
      userId,
      items: items.map(item => ({
        productId: item.productId || item.product.id || item.cartId || 0,
        quantity: item.quantity
      }))
    };

    this.http.post<any>(`${this.api}/PlaceOrder`, payload).pipe(
      catchError(err => {
        console.error('PlaceOrder API error:', err);
        return of(null);
      })
    ).subscribe({
      next: (res) => {
        console.log('PlaceOrder API response:', res);
        this.clearCart(userId);
      },
      error: (err) => {
        console.error('PlaceOrder subscription error:', err);
        this.clearCart(userId);
      }
    });
  }
}
