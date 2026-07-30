import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { ProductService, Product } from '../product.service';
import { CartService } from '../cart.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private router = inject(Router);

  protected readonly Math = Math;
  product: Product | undefined;
  activeThumbnailIndex = 0;
  selectedSize = '';
  isCopied = false;
  isDetailsOpen = true;
  isWishlisted = false;
  
  // Custom Modal States
  showModal = false;
  modalTitle = '';
  modalMessage = '';
  
  // Custom size prices mapping (optional detail from Meesho screenshot)
  sizePrices: { [key: string]: number } = {};

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (idStr) {
        const id = parseInt(idStr, 10);
        this.product = this.productService.getProductById(id);
        if (this.product) {
          // Initialize sizes price mappings
          const sizes = this.getProductSizes();
          sizes.forEach(size => {
            // Apply slight variations for size prices, or match base price
            this.sizePrices[size] = this.product!.price;
          });
        }
      }
    });
  }

  getProductSizes(): string[] {
    if (!this.product) return [];
    const name = this.product.name.toLowerCase();
    if (
      name.includes('saree') || 
      name.includes('dohar') || 
      name.includes('bedsheet') || 
      name.includes('earrings') || 
      name.includes('bottle') || 
      name.includes('serum') || 
      name.includes('earphones') || 
      name.includes('pan')
    ) {
      return ['Free Size'];
    }
    return ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
  }

  getThumbnails(): string[] {
    if (!this.product) return [];
    // Standard catalog data only has 1 image. 
    // We mock 4 thumbnails using the same image (representing different views/details).
    return [
      this.product.image,
      this.product.image,
      this.product.image,
      this.product.image
    ];
  }

  selectThumbnail(index: number) {
    this.activeThumbnailIndex = index;
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  toggleWishlist() {
    this.isWishlisted = !this.isWishlisted;
  }

  toggleDetails() {
    this.isDetailsOpen = !this.isDetailsOpen;
  }

  copyDetails() {
    if (!this.product) return;
    const textToCopy = `Product Brand: ${this.product.brand}\nProduct Name: ${this.product.name}\nPrice: ₹${this.product.price}\nRating: ${this.product.rating}★`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      this.isCopied = true;
      setTimeout(() => this.isCopied = false, 2000);
    });
  }

  showNotification(title: string, message: string) {
    this.modalTitle = title;
    this.modalMessage = message;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  addToCart() {
    if (!this.selectedSize && this.getProductSizes().length > 1) {
      this.showNotification('Select Size', 'Please select a size first!');
      return;
    }
    if (this.product) {
      this.cartService.addToCart(this.product, this.selectedSize || 'Free Size', 1);
      this.showNotification('Added to Cart', `${this.product.name} (${this.selectedSize || 'Free Size'}) has been added to your cart!`);
    }
  }

  buyNow() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    if (!this.selectedSize && this.getProductSizes().length > 1) {
      this.showNotification('Select Size', 'Please select a size first!');
      return;
    }
    if (this.product) {
      this.cartService.addToCart(this.product, this.selectedSize || 'Free Size', 1);
      this.router.navigate(['/cart']);
    }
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

  // Get mock generic product highlights based on the item
  getHighlights(): { key: string; value: string }[] {
    if (!this.product) return [];
    
    // Explicit cases for original products to match screenshot properties
    if (this.product.id === 1) {
      return [
        { key: 'Color', value: 'Green' },
        { key: 'Fabric', value: 'Rayon Slub' },
        { key: 'Stitch Type', value: 'Stitched' },
        { key: 'Generic Name', value: 'Kurta Set' },
        { key: 'Bottomwear Fabric', value: 'Rayon Slub' },
        { key: 'Bottomwear Color', value: 'Green' }
      ];
    }
    if (this.product.id === 2) {
      return [
        { key: 'Color', value: 'Green' },
        { key: 'Fabric', value: 'Cotton' },
        { key: 'Generic Name', value: 'Tshirts' },
        { key: 'Stitch Type', value: 'Stitched' },
        { key: 'Print or Pattern Type', value: 'Printed' }
      ];
    }
    if (this.product.id === 4) {
      return [
        { key: 'Color', value: 'Yellow' },
        { key: 'Fabric', value: 'Pure Cotton' },
        { key: 'Generic Name', value: 'Dohar' },
        { key: 'Print or Pattern Type', value: 'Solid' }
      ];
    }

    const name = this.product.name.toLowerCase();
    
    // Determine category based on keywords
    if (name.includes('t-shirt') || name.includes('hoodie') || name.includes('trousers') || name.includes('skirt') || name.includes('kurta') || name.includes('ethnic') || name.includes('kurti')) {
      return [
        { key: 'Color', value: name.includes('green') ? 'Green' : name.includes('yellow') ? 'Yellow' : name.includes('red') ? 'Red' : 'Multicolor' },
        { key: 'Fabric', value: name.includes('cotton') ? 'Pure Cotton' : 'Polyester' },
        { key: 'Stitch Type', value: 'Stitched' },
        { key: 'Generic Name', value: name.includes('t-shirt') ? 'Active Tshirts' : 'Ethnic Wear' },
        { key: 'Print or Pattern Type', value: name.includes('printed') ? 'Printed' : 'Solid' }
      ];
    } else if (name.includes('saree')) {
      return [
        { key: 'Color', value: 'Multicolor / Gold' },
        { key: 'Fabric', value: 'Banarasi Silk' },
        { key: 'Stitch Type', value: 'Unstitched Blouse piece' },
        { key: 'Generic Name', value: 'Saree' },
        { key: 'Print or Pattern Type', value: 'Woven design' }
      ];
    } else if (name.includes('dohar') || name.includes('bedsheet')) {
      return [
        { key: 'Color', value: 'Multicolor' },
        { key: 'Fabric', value: 'Cotton' },
        { key: 'Generic Name', value: 'Bedsheets' },
        { key: 'Thread Count', value: '180' }
      ];
    } else if (name.includes('earrings') || name.includes('necklace')) {
      return [
        { key: 'Color', value: 'Silver / Oxidised' },
        { key: 'Material', value: 'Alloy' },
        { key: 'Generic Name', value: 'Jewellery' },
        { key: 'Type', value: 'Jhumkas / Necklaces' }
      ];
    } else {
      return [
        { key: 'Brand', value: this.product.brand },
        { key: 'Generic Name', value: 'Consumer Goods' },
        { key: 'Quantity', value: '1 Unit' }
      ];
    }
  }
}
