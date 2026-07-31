import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment/environment';
import { getCategoryFallbackImage } from '../product.service';

export interface OrderItem {
  orderId: number;
  userId: number;
  productId: number;
  productName: string;
  category: string;
  price: number;
  imageUrl: string;
  quantity: number;
  totalAmount: number;
  orderStatus: string;
  orderDate: string;
}

export interface GroupedOrder {
  groupKey: string;
  displayOrderIds: string;
  orderDate: string;
  orderStatus: string;
  totalAmount: number;
  items: OrderItem[];
}

@Component({
  selector: 'app-orders-history',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './orders-history.html',
  styleUrl: './orders-history.css'
})
export class OrdersHistory implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private api = `${environment.apiUrl}/MUsers`;

  orders: OrderItem[] = [];
  groupedOrders: GroupedOrder[] = [];
  isLoading = true;
  defaultUserId = 3;

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.http.get<any>(`${this.api}/GetUserOrders/${this.defaultUserId}`).subscribe({
      next: (res) => {
        const list = Array.isArray(res) ? res : (res?.data || res?.result || []);
        const mappedList: OrderItem[] = list.map((item: any) => {
          const rawUrl = String(item.imageUrl || item.ImageUrl || '').trim();
          const validUrl = (rawUrl && rawUrl !== 'null' && rawUrl !== 'undefined' && rawUrl !== 'img') 
            ? rawUrl 
            : getCategoryFallbackImage(item.category, item.productName);

          return {
            orderId: item.orderId ?? item.OrderId ?? 0,
            userId: item.userId ?? item.UserId ?? 3,
            productId: item.productId ?? item.ProductId ?? 0,
            productName: item.productName ?? item.ProductName ?? 'Product',
            category: item.category ?? item.Category ?? 'Electronics',
            price: Number(item.price ?? item.Price ?? 0),
            imageUrl: validUrl,
            quantity: Number(item.quantity ?? item.Quantity ?? 1),
            totalAmount: Number(item.totalAmount ?? item.TotalAmount ?? 0),
            orderStatus: item.orderStatus ?? item.OrderStatus ?? 'Confirmed',
            orderDate: item.orderDate ?? item.OrderDate ?? new Date().toISOString()
          };
        });

        this.orders = mappedList;
        this.groupedOrders = this.groupOrdersByDateTime(mappedList);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching user orders:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  groupOrdersByDateTime(items: OrderItem[]): GroupedOrder[] {
    const groupsMap = new Map<string, OrderItem[]>();

    for (const item of items) {
      const formattedKey = this.formatDate(item.orderDate);
      const key = formattedKey || item.orderDate;

      if (!groupsMap.has(key)) {
        groupsMap.set(key, []);
      }
      groupsMap.get(key)!.push(item);
    }

    const result: GroupedOrder[] = [];

    groupsMap.forEach((groupItems, key) => {
      const first = groupItems[0];
      const ids = groupItems.map(i => `#${i.orderId}`);
      const displayOrderIds = ids.length === 1 ? `Order ${ids[0]}` : `Order ${ids.join(', ')}`;
      const totalAmount = groupItems.reduce((sum, i) => sum + i.totalAmount, 0);

      result.push({
        groupKey: key,
        displayOrderIds,
        orderDate: first.orderDate,
        orderStatus: first.orderStatus,
        totalAmount,
        items: groupItems
      });
    });

    return result;
  }

  onImageError(event: Event, item: OrderItem): void {
    const target = event.target as HTMLImageElement;
    const fallback = getCategoryFallbackImage(item.category, item.productName);
    if (target && target.src !== fallback) {
      target.src = fallback;
      item.imageUrl = fallback;
    }
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  }
}
