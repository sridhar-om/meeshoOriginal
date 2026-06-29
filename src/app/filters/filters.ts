import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FilterSection {
  key: string;
  label: string;
  open: boolean;
  type: 'checkbox' | 'pill' | 'price' | 'rating';
  searchable?: boolean;
  searchQuery?: string;
  options?: FilterOption[];
  pillOptions?: PillOption[];
  minPrice?: number;
  maxPrice?: number;
  selectedMin?: number;
  selectedMax?: number;
}

interface FilterOption {
  label: string;
  checked: boolean;
}

interface PillOption {
  label: string;
  selected: boolean;
}

@Component({
  selector: 'app-filters',
  imports: [CommonModule, FormsModule],
  templateUrl: './filters.html',
  styleUrl: './filters.css',
})
export class Filters {
  sortValue = 'relevance';

  sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest First' },
  ];

  sortOpen = false;

  filters: FilterSection[] = [
    {
      key: 'category',
      label: 'Category',
      open: false,
      type: 'checkbox',
      searchable: true,
      searchQuery: '',
      options: [
        { label: 'Women T-shirts', checked: false },
        { label: 'Women Tops And Tunics', checked: false },
        { label: 'Analog Watches', checked: false },
        { label: 'Appliance Covers', checked: false },
        { label: 'Bangles & Bracelets', checked: false },
        { label: 'Bedsheets', checked: false },
        { label: 'Blouses', checked: false },
        { label: 'Caps & Hats', checked: false },
        { label: 'Dresses', checked: false },
        { label: 'Earrings & Studs', checked: false },
        { label: 'Ethnic Wear', checked: false },
        { label: 'Footwear', checked: false },
      ]
    },
    {
      key: 'gender',
      label: 'Gender',
      open: false,
      type: 'pill',
      pillOptions: [
        { label: 'Boys', selected: false },
        { label: 'Girls', selected: false },
        { label: 'Men', selected: false },
        { label: 'Women', selected: false },
      ]
    },
    {
      key: 'color',
      label: 'Color',
      open: false,
      type: 'checkbox',
      options: [
        { label: 'Red', checked: false },
        { label: 'Blue', checked: false },
        { label: 'Green', checked: false },
        { label: 'Black', checked: false },
        { label: 'White', checked: false },
        { label: 'Yellow', checked: false },
        { label: 'Pink', checked: false },
        { label: 'Orange', checked: false },
      ]
    },
    {
      key: 'fabric',
      label: 'Fabric',
      open: false,
      type: 'checkbox',
      options: [
        { label: 'Cotton', checked: false },
        { label: 'Silk', checked: false },
        { label: 'Polyester', checked: false },
        { label: 'Rayon', checked: false },
        { label: 'Georgette', checked: false },
        { label: 'Chiffon', checked: false },
      ]
    },
    {
      key: 'size',
      label: 'Size',
      open: false,
      type: 'checkbox',
      options: [
        { label: 'XS', checked: false },
        { label: 'S', checked: false },
        { label: 'M', checked: false },
        { label: 'L', checked: false },
        { label: 'XL', checked: false },
        { label: 'XXL', checked: false },
        { label: 'Free Size', checked: false },
      ]
    },
    {
      key: 'price',
      label: 'Price',
      open: false,
      type: 'price',
      minPrice: 0,
      maxPrice: 5000,
      selectedMin: 0,
      selectedMax: 5000,
      options: [],
      pillOptions: [],
    },
    {
      key: 'rating',
      label: 'Rating',
      open: false,
      type: 'rating',
      options: [
        { label: '4★ & above', checked: false },
        { label: '3★ & above', checked: false },
        { label: '2★ & above', checked: false },
      ]
    },
    {
      key: 'occasion',
      label: 'Occassion',
      open: false,
      type: 'checkbox',
      options: [
        { label: 'Casual', checked: false },
        { label: 'Formal', checked: false },
        { label: 'Party', checked: false },
        { label: 'Festive', checked: false },
        { label: 'Wedding', checked: false },
      ]
    }
  ];

  toggleSort(): void {
    this.sortOpen = !this.sortOpen;
  }

  selectSort(val: string): void {
    this.sortValue = val;
    this.sortOpen = false;
  }

  getSortLabel(): string {
    return this.sortOptions.find(o => o.value === this.sortValue)?.label ?? 'Relevance';
  }

  toggleFilter(f: FilterSection): void {
    f.open = !f.open;
  }

  filteredOptions(f: FilterSection): FilterOption[] {
    const opts = f.options ?? [];
    if (!f.searchable || !f.searchQuery) return opts;
    const q = f.searchQuery.toLowerCase();
    return opts.filter(o => o.label.toLowerCase().includes(q));
  }

  togglePill(pill: PillOption): void {
    pill.selected = !pill.selected;
  }

  hasActiveFilters(): boolean {
    return this.filters.some(f => {
      if (f.type === 'pill') return f.pillOptions?.some(p => p.selected);
      if (f.type === 'price') return f.selectedMin !== f.minPrice || f.selectedMax !== f.maxPrice;
      return f.options?.some(o => o.checked);
    });
  }

  clearAll(): void {
    this.filters.forEach(f => {
      f.options?.forEach(o => (o.checked = false));
      f.pillOptions?.forEach(p => (p.selected = false));
      if (f.type === 'price') {
        f.selectedMin = f.minPrice;
        f.selectedMax = f.maxPrice;
      }
    });
  }
}
