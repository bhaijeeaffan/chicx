export type Category = 'Men' | 'Women' | 'Accessories' | 'Footwear';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  sizes: string[];
  colors: ProductColor[];
  image: string;
  imageClass?: string;
  hoverImage: string;
  hoverImageClass?: string;
  gallery: Array<{
    src: string;
    alt: string;
    className?: string;
  }>;
  description: string;
  details: string[];
  featured?: boolean;
  trending?: boolean;
  isNew?: boolean;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  image: string;
  imageClass?: string;
  productSlug: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageClass?: string;
  featured?: boolean;
  pullQuote: string;
  paragraphs: string[];
}

export interface LookbookFrame {
  id: string;
  title: string;
  season: string;
  location: string;
  image: string;
  imageClass?: string;
  aspect: 'tall' | 'wide' | 'square';
  productIds: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  quote: string;
  purchasedItem: string;
  avatar: string;
  avatarClass?: string;
}

export interface UserSession {
  name: string;
  email: string;
  memberSince: string;
}

export interface ToastItem {
  id: string;
  title: string;
  subtitle?: string;
  tone?: 'default' | 'accent' | 'error';
}
