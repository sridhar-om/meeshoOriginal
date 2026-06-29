import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OnInit, OnDestroy } from '@angular/core';
import { Filters } from '../filters/filters';
import { Products } from '../products/products';
interface BannerSlide {
  image: string;
  alt: string;
}

interface ArchCategory {
  label: string;
  image: string;
  purple?: boolean;
}

@Component({
  selector: 'app-landing-page',
  imports: [CommonModule,Filters,Products],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage implements OnInit, OnDestroy {
  currentSlide = 0;
  private slideInterval: any;

  archCategories: ArchCategory[] = [
    {
      label: 'Ethnic Wear',
      image: 'images/EthnicWear.webp',
      purple: true
    },
    {
      label: 'Western Dresses',
      image: 'images/WesternDresses.webp'
    },
    {
      label: 'Menswear',
      image: 'images/MensWear.webp'
    },
    {
      label: 'Footwear',
      image: 'images/FootWear.webp',
      purple: true
    },
    {
      label: 'Home Decor',
      image: 'images/HomeDecor.webp'
    },
    {
      label: 'Beauty',
      image: 'images/Beauty.webp'
    },
    {
      label: 'Accessories',
      image: 'images/Accessories.webp'
    },
    {
      label: 'Grocery',
      image: 'images/Grocery.webp'
    }
  ];

  banners: BannerSlide[] = [
    {
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Women fashion collection'
    },
    {
      image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Home decor collection'
    },
    {
      image: 'https://images.pexels.com/photos/3965548/pexels-photo-3965548.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Electronics deals'
    },
    {
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Men fashion collection'
    }
  ];


  ngOnInit(): void {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  ngOnDestroy(): void {
    clearInterval(this.slideInterval);
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.banners.length) % this.banners.length;
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.banners.length;
  }
}
