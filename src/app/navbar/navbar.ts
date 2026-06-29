import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

export interface MegaMenuSection {
  title: string;
  items: string[];
}

export interface NavCategory {
  label: string;
  isPopular?: boolean;
  megaMenu?: MegaMenuSection[];
}

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterOutlet,RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  activeCategory: NavCategory | null = null;

  categories: NavCategory[] = [
    {
      label: 'Popular',
      isPopular: true,
      megaMenu: [
        {
          title: "Women's Clothing",
          items: ['Sarees', 'Kurtas & Suits', 'Leggings & Churidars', 'Ethnic Wear', 'Western Wear', 'Tops', 'Dresses & Jumpsuits', 'Blouses', 'Nightwear & Loungewear', 'Maternity']
        },
        {
          title: "Men's Clothing",
          items: ['T-Shirts', 'Shirts', 'Ethnic Wear', 'Jeans', 'Trousers', 'Shorts', 'Sweatshirts', 'Sports & Activewear', 'Innerwear & Sleepwear', 'Suits & Blazers']
        },
        {
          title: "Women's Footwear",
          items: ['Heels', 'Flats', 'Sandals', 'Sports Shoes', 'Casual Shoes', 'Boots', 'Bellies', 'Wedges', 'Flip-Flops', 'Slippers']
        },
        {
          title: 'Kids',
          items: ['Boys Clothing', 'Girls Clothing', 'Kids Footwear', 'School Bags', 'Toys', 'Cycles & Ride-ons', 'Kids Accessories']
        },
        {
          title: 'Home & Kitchen',
          items: ['Bedsheets', 'Curtains', 'Cushions & Covers', 'Kitchen Accessories', 'Home Decor', 'Cookware', 'Bathroom Accessories', 'Storage & Organization']
        },
        {
          title: 'Beauty & Health',
          items: ['Skin Care', 'Hair Care', 'Makeup', 'Fragrances', 'Health Monitors', 'Vitamins & Supplements', 'Personal Care Appliances']
        }
      ]
    },
    {
      label: 'Kurti, Saree & Lehenga',
      megaMenu: [
        {
          title: 'Kurtas & Suits',
          items: ['View All', 'Kurtas', 'Salwar Suits', 'Patiala Suits', 'Dress Materials', 'Kurta Sets', 'Anarkali Suits', 'Sharara & Gharara Sets']
        },
        {
          title: 'Sarees',
          items: ['View All', 'Cotton Sarees', 'Silk Sarees', 'Georgette Sarees', 'Chiffon Sarees', 'Net Sarees', 'Printed Sarees', 'Embroidered Sarees', 'Designer Sarees']
        },
        {
          title: 'Lehengas',
          items: ['View All', 'Bridal Lehengas', 'Party Lehengas', 'Designer Lehengas', 'Lehenga Cholis', 'Chaniya Cholis', 'Kids Lehengas']
        },
        {
          title: 'Ethnic Extras',
          items: ['Blouses', 'Dupattas & Stoles', 'Petticoats', 'Ethnic Jackets', 'Kurtis', 'Palazzos', 'View All']
        }
      ]
    },
    {
      label: 'Women Western',
      megaMenu: [
        {
          title: 'Tops & Tees',
          items: ['View All', 'Casual Tops', 'Formal Tops', 'Crop Tops', 'Tank Tops', 'Printed Tops', 'Sleeveless Tops', 'T-Shirts']
        },
        {
          title: 'Bottoms',
          items: ['View All', 'Jeans', 'Trousers', 'Shorts', 'Skirts', 'Jeggings', 'Palazzos', 'Track Pants', 'Capris']
        },
        {
          title: 'Dresses & Jumpsuits',
          items: ['View All', 'Casual Dresses', 'Party Dresses', 'Maxi Dresses', 'Mini Dresses', 'Jumpsuits', 'Playsuits', 'Co-ords']
        },
        {
          title: 'Outerwear',
          items: ['Jackets & Coats', 'Blazers', 'Sweatshirts', 'Hoodies', 'Sweaters', 'Shrugs', 'View All']
        },
        {
          title: 'Activewear',
          items: ['Sports T-Shirts', 'Sports Bras', 'Yoga Pants', 'Gym Wear', 'Cycling Shorts', 'View All']
        }
      ]
    },
    {
      label: 'Lingerie',
      megaMenu: [
        {
          title: 'Innerwear',
          items: ['Women Bra', 'Women Panties', 'Other Innerwear']
        },
        {
          title: 'Sleepwear',
          items: ['Women Nightsuits', 'Women Nightdress', 'Other Sleepwear']
        },
        {
          title: 'Sports Wear',
          items: ['Sports Bottomwear', 'Sports Bra', 'Top & Bottom Sets']
        },
        {
          title: 'Maternity Wear',
          items: ['Kurti & Topwear', 'Feeding Bras', 'Briefs & Bottomwear']
        }
      ]
    },
    {
      label: 'Men',
      megaMenu: [
        {
          title: "Men's Clothing",
          items: ['View All', 'T-Shirts', 'Shirts', 'Jeans', 'Trousers & Pants', 'Shorts', 'Ethnic Wear', 'Suits & Blazers', 'Sweatshirts & Hoodies', 'Track Pants']
        },
        {
          title: 'Innerwear & Sleepwear',
          items: ['View All', 'Briefs', 'Boxers', 'Vests', 'Nightsuits', 'Pyjamas', 'Thermal Wear']
        },
        {
          title: "Men's Footwear",
          items: ['View All', 'Sports Shoes', 'Casual Shoes', 'Formal Shoes', 'Sandals & Floaters', 'Flip-Flops', 'Loafers', 'Boots']
        },
        {
          title: "Men's Accessories",
          items: ['Belts', 'Wallets', 'Ties & Pocket Squares', 'Caps & Hats', 'Sunglasses', 'Watches', 'Bags & Backpacks', 'View All']
        },
        {
          title: 'Sports & Active',
          items: ['Sports T-Shirts', 'Track Suits', 'Gym Wear', 'Sports Shoes', 'Yoga & Fitness', 'View All']
        }
      ]
    },
    {
      label: 'Kids & Toys',
      megaMenu: [
        {
          title: 'Kids Clothing',
          items: ['Girls', 'Boys', 'Babies', 'Clothing Sets', 'Frocks & Dresses', 'T-Shirt & Polos']
        },
        {
          title: 'Kids Toys',
          items: ['Toys & Games', 'Summer Picks', 'Best Sellers', 'Baby Gears']
        },
        {
          title: 'Kids Accessories',
          items: ['Bags & Backpacks', 'Kids Accessories', 'Party Items']
        },
        {
          title: 'Baby Care',
          items: ['View All', 'Baby Bedding & Accessories', 'Newborn Care', 'Diapers', 'Baby Mosquito nets', 'Baby Dry Sheets']
        }
      ]
    },
    {
      label: 'Home & Kitchen',
      megaMenu: [
        {
          title: 'Home Decor',
          items: ['View All', 'Covers', 'Key Holders', 'Artificial Plants', 'Pooja Needs', 'Party Supplies', 'Wallpapers & Stickers', 'Showpieces & Idols', 'Clocks & Wall Decor']
        },
        {
          title: 'Kitchen & Appliances',
          items: ['View All', 'Storage & Organizers', 'Cookware', 'Kitchen Tools', 'Kitchen Appliances', 'Dinnerware', 'Glasses & Barware', 'Kitchen Linen', 'Home Appliances']
        },
        {
          title: 'Home Textiles',
          items: ['View All', 'Bedsheets', 'Curtains & Accessories', 'Doormats & Carpets', 'Pillow, Cushion & Covers', 'Blankets & Comforters']
        },
        {
          title: 'Home Improvement',
          items: ['All Home Essentials', 'Bathroom Accessories', 'Cleaning Supplies', 'Gardening', 'Home Tools', 'Insect Protection']
        },
        {
          title: 'Furniture',
          items: ['Shoe Racks', 'Study Tables', 'Collapsible Wardrobes', 'Wall Shelves', 'Home Temple', 'Hammock Swing']
        }
      ]
    },
    {
      label: 'Beauty & Health',
      megaMenu: [
        {
          title: 'Makeup',
          items: ['Lipstick', 'Eye Shadow and Liner', 'Face Makeup', 'Makeup Kits & Combos', 'Hair Curlers', 'Nail Makeup', 'Brushes & Accessories', 'Hair Removal', 'Perfumes & More']
        },
        {
          title: 'Personal Care',
          items: ['View All', 'Body Lotion', 'Hair Oil & Shampoo', 'Whitening Creams', 'Straighteners & Dryers', 'Face Oil & Serum', 'Face Wash', 'Face Masks & Peels', 'Soaps & Scrubs']
        },
        {
          title: 'Healthcare',
          items: ['View All', 'Oral Care', 'Winter Healthcare', 'Ear Cleaner', 'Health Monitor & Massagers', 'Foot care', 'Sexual Wellness', 'Ayurveda & Nutrition', 'Sanitary Pads & More']
        },
        {
          title: 'Baby & Mom',
          items: ['View All', 'Baby Care Essentials', 'Mom Care']
        },
        {
          title: 'Mens Care',
          items: ['Trimmers', 'Beard Oil', 'Men Perfumes & Deodorant', 'Hair Gels, Wax & Spray', "Men's Face & Body Care", 'Budget Grooming Kits']
        }
      ]
    },
    {
      label: 'Jewellery & Accessories',
      megaMenu: [
        {
          title: 'Jewellery',
          items: ['View All', 'Necklaces & Chains', 'Earrings', 'Bangles & Bracelets', 'Rings', 'Maang Tikka', 'Anklets', 'Nose Rings', 'Jewellery Sets', 'Pendants & Lockets']
        },
        {
          title: "Women's Accessories",
          items: ['View All', 'Sunglasses', 'Belts', 'Scarves & Stoles', 'Hair Accessories', 'Caps & Hats', 'Handkerchiefs', 'Socks', 'Gloves']
        },
        {
          title: "Men's Accessories",
          items: ['View All', 'Men Sunglasses', 'Men Belts', 'Men Wallets', 'Ties & Pocket Squares', 'Caps & Hats', 'Men Socks', 'Men Rings & Bracelets']
        },
        {
          title: 'Watches',
          items: ['View All', 'Women Watches', 'Men Watches', 'Kids Watches', 'Smart Watches', 'Couple Watches']
        }
      ]
    },
    {
      label: 'Bags & Footwear',
      megaMenu: [
        {
          title: "Women's Footwear",
          items: ['View All', 'Heels', 'Flats', 'Sandals', 'Sports Shoes', 'Casual Shoes', 'Boots', 'Bellies', 'Wedges', 'Flip-Flops']
        },
        {
          title: "Men's Footwear",
          items: ['View All', 'Sports Shoes', 'Casual Shoes', 'Formal Shoes', 'Sandals & Floaters', 'Flip-Flops', 'Loafers', 'Boots']
        },
        {
          title: "Women's Bags",
          items: ['View All', 'Handbags', 'Clutches', 'Tote Bags', 'Sling Bags', 'Backpacks', 'Wallets', 'Travel Bags']
        },
        {
          title: "Men's Bags",
          items: ['View All', 'Backpacks', 'Messenger Bags', 'Wallets', 'Travel Bags', 'Laptop Bags', 'Gym Bags']
        },
        {
          title: "Kids' Footwear",
          items: ['View All', 'Girls Shoes', 'Boys Shoes', 'Baby Shoes', 'School Shoes', 'Sports Shoes']
        }
      ]
    },
    {
      label: 'Electronics',
      megaMenu: [
        {
          title: 'Audio & Mobiles',
          items: ['Neckband', 'Speakers', 'Cases & Covers', 'Bluetooth Earbuds', 'Wired Earphone']
        },
        {
          title: 'Accessories',
          items: ['Mobile Holders', 'Mobile Chargers & Cables', 'Power Banks', 'Microphone', 'Selfie Stick & Ringlight', 'Tripod & Monopod', 'Extension Cord', 'Screen Expanders & Magnifiers', 'View All']
        },
        {
          title: 'Cameras & Computers',
          items: ['View All', 'Cameras', 'Memory Cards', 'Laptops & Accessories', 'Computer Peripherals', 'Smart TV Accessories']
        },
        {
          title: 'Smart Devices',
          items: ['View All', 'Smart Watches', 'Fitness Bands', 'Smart Home Devices', 'Bluetooth Devices']
        }
      ]
    },
    {
      label: 'Watches',
      megaMenu: [
        {
          title: 'Watches by Gender',
          items: ['View All', 'Men Watches', 'Women Watches', 'Kids Watches', 'Couple Watches', 'Unisex Watches']
        },
        {
          title: 'By Type',
          items: ['Analog Watches', 'Digital Watches', 'Smart Watches', 'Chronograph', 'Fitness Bands', 'Pocket Watches']
        },
        {
          title: 'By Brand',
          items: ['View All Brands', 'Titan', 'Fastrack', 'Fossil', 'Casio', 'Sonata', 'Maxima', 'Timex']
        }
      ]
    }
  ];

  showMenu(cat: NavCategory): void {
    if (cat.megaMenu) {
      this.activeCategory = cat;
    }
  }

  hideMenu(): void {
    this.activeCategory = null;
  }
}
