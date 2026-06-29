import { Injectable } from '@angular/core';

export interface SareeProduct {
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
}

@Injectable({
  providedIn: 'root',
})
export class SareesFilters {
  private sarees: SareeProduct[] = [
      {
        id: 1,
        name: 'Floral Embroidered Anarkali Kurta',
        image: './images/dress1.avif',
        brand: 'Libas',
        price: 349,
        originalPrice: 1299,
        discount: 73,
        rating: 4.2,
        ratingCount: 3421,
        freeDelivery: true,
        badge: 'Super Saver'
      },
      {
        id: 2,
        name: 'Printed Regular Fit Cotton T-Shirt',
        image: './images/dress2.avif',
        brand: 'HIGHLANDER',
        price: 249,
        originalPrice: 799,
        discount: 69,
        rating: 4.0,
        ratingCount: 5102,
        freeDelivery: true,
        sponsored: true
      },
      {
        id: 3,
        name: 'Women Solid Straight Ethnic Dress',
        image: './images/dress3.avif',
        brand: 'AHIKA',
        price: 399,
        originalPrice: 1599,
        discount: 75,
        rating: 3.9,
        ratingCount: 1892,
        freeDelivery: false,
        badge: 'Trending'
      },
      // {
      //   id: 4,
      //   name: 'Pure Cotton Reversible Dohar',
      //   image: './images/dress4.avif',
      //   brand: 'Welhouse',
      //   price: 499,
      //   originalPrice: 2499,
      //   discount: 80,
      //   rating: 4.3,
      //   ratingCount: 6781,
      //   freeDelivery: true
      // },
      // {
      //   id: 5,
      //   name: 'Ethnic Motifs Woven Banarasi Saree',
      //   image: './images/dress9.avif',
      //   brand: 'Mitera',
      //   price: 799,
      //   originalPrice: 2999,
      //   discount: 73,
      //   rating: 4.5,
      //   ratingCount: 9203,
      //   freeDelivery: true,
      //   badge: 'Top Seller'
      // },
      {
        id: 6,
        name: 'Solid Round Neck Casual Hoodie',
        image: './images/dress6.avif',
        brand: 'BEWAKOOF',
        price: 449,
        originalPrice: 1499,
        discount: 70,
        rating: 4.1,
        ratingCount: 2340,
        freeDelivery: true
      },
      {
        id: 7,
        name: 'Women Floral Printed Chiffon Kurti',
        image: './images/dress12.avif',
        brand: 'Varanga',
        price: 299,
        originalPrice: 999,
        discount: 70,
        rating: 4.0,
        ratingCount: 4512,
        freeDelivery: false,
        sponsored: true
      },
      // {
      //   id: 8,
      //   name: 'Block Print Cotton Bedsheet Set',
      //   image: './images/dress8.avif',
      //   brand: 'Story@Home',
      //   price: 599,
      //   originalPrice: 1999,
      //   discount: 70,
      //   rating: 4.4,
      //   ratingCount: 8912,
      //   freeDelivery: true,
      //   badge: 'Best Value'
      // },
      {
        id: 9,
        name: 'Oxidised Silver Jhumka Earrings',
        image: './images/dress7.avif',
        brand: 'Shining Diva',
        price: 149,
        originalPrice: 699,
        discount: 79,
        rating: 4.2,
        ratingCount: 12043,
        freeDelivery: true
      },
      // {
      //   id: 10,
      //   name: 'Casual Slip-On Canvas Shoes',
      //   image: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'Campus',
      //   price: 599,
      //   originalPrice: 1799,
      //   discount: 67,
      //   rating: 3.8,
      //   ratingCount: 3210,
      //   freeDelivery: false
      // },
      // {
      //   id: 11,
      //   name: 'Moisturising Vitamin C Face Serum',
      //   image: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'WOW Skin Science',
      //   price: 299,
      //   originalPrice: 899,
      //   discount: 67,
      //   rating: 4.6,
      //   ratingCount: 21032,
      //   freeDelivery: true,
      //   badge: 'Bestseller'
      // },
      // {
      //   id: 12,
      //   name: 'Stainless Steel Water Bottle 1L',
      //   image: 'https://images.pexels.com/photos/4397925/pexels-photo-4397925.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'Milton',
      //   price: 349,
      //   originalPrice: 999,
      //   discount: 65,
      //   rating: 4.3,
      //   ratingCount: 7652,
      //   freeDelivery: true
      // },
      // {
      //   id: 13,
      //   name: 'Men Slim Fit Formal Trousers',
      //   image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'Arrow',
      //   price: 899,
      //   originalPrice: 2499,
      //   discount: 64,
      //   rating: 4.1,
      //   ratingCount: 4310,
      //   freeDelivery: true,
      //   sponsored: true
      // },
      // {
      //   id: 14,
      //   name: 'Bohemian Beaded Layered Necklace',
      //   image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'Zaveri Pearls',
      //   price: 199,
      //   originalPrice: 799,
      //   discount: 75,
      //   rating: 4.0,
      //   ratingCount: 5590,
      //   freeDelivery: false
      // },
      // {
      //   id: 15,
      //   name: 'Sport Lace-Up Running Shoes',
      //   image: './images/dress5.avif',
      //   brand: 'Sparx',
      //   price: 699,
      //   originalPrice: 2199,
      //   discount: 68,
      //   rating: 4.2,
      //   ratingCount: 9812,
      //   freeDelivery: true,
      //   badge: 'Flash Sale'
      // },
      // {
      //   id: 16,
      //   name: 'Wireless Bluetooth Neckband Earphones',
      //   image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'boAt',
      //   price: 799,
      //   originalPrice: 2999,
      //   discount: 73,
      //   rating: 4.4,
      //   ratingCount: 34210,
      //   freeDelivery: true,
      //   badge: 'Top Rated'
      // },
      {
        id: 17,
        name: 'Oversized Graphic Cotton T-shirt',
        image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400',
        brand: 'RARE RABBIT',
        price: 499,
        originalPrice: 1499,
        discount: 67,
        rating: 4.3,
        ratingCount: 1832,
        freeDelivery: true
      },
      {
        id: 18,
        name: 'Ceramic Non-Stick Cooking Pan',
        image: './images/dress10.avif',
        brand: 'Wonderchef',
        price: 999,
        originalPrice: 2999,
        discount: 67,
        rating: 4.5,
        ratingCount: 6210,
        freeDelivery: true,
        badge: 'New'
      },
      // {
      //   id: 19,
      //   name: 'Women A-line Midi Skirt',
      //   image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'MAX',
      //   price: 399,
      //   originalPrice: 1099,
      //   discount: 64,
      //   rating: 3.9,
      //   ratingCount: 2130,
      //   freeDelivery: false,
      //   sponsored: true
      // },
      // {
      //   id: 20,
      //   name: 'Herbal Anti-Dandruff Shampoo 300ml',
      //   image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=400',
      //   brand: 'Mamaearth',
      //   price: 199,
      //   originalPrice: 499,
      //   discount: 60,
      //   rating: 4.1,
      //   ratingCount: 18750,
      //   freeDelivery: true
      // }
    ];
  
    getProducts(): SareeProduct[] {
      return this.sarees;
    }
  
    getProductById(id: number): SareeProduct | undefined {
      return this.sarees.find(p => p.id === id);
    }
  
    getSlug(name: string): string {
      return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
    }
}
