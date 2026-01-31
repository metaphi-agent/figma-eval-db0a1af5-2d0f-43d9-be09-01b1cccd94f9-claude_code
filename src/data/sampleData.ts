import { Product } from '../components/blocks/ProductCard';
import { CartProduct } from '../components/blocks/CartItem';

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'boho', label: 'Boho' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'modern', label: 'Modern' },
  { id: 'living-room', label: 'Living room' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'dining', label: 'Dining' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Cascade - Ebony Slate/ Natural white',
    brand: 'Jaipur Rugs',
    price: 2899,
    image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&h=400&fit=crop',
    badge: 'new',
    inStock: true,
  },
  {
    id: '2',
    name: 'Verde Marble Chakla',
    brand: 'Ellementry',
    price: 3350,
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&h=400&fit=crop',
    inStock: true,
  },
  {
    id: '3',
    name: 'Mimosa Metal Jar Wax Candle',
    brand: 'Ellementry',
    price: 3350,
    image: 'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop',
    inStock: true,
  },
  {
    id: '4',
    name: 'Manthitha Rug 12 x 12 ft',
    brand: 'Jaipur Rugs',
    price: 8000,
    originalPrice: 10000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop',
    badge: 'sale',
    inStock: true,
  },
  {
    id: '5',
    name: 'Tashi Candle Holder',
    brand: 'Best of Bharat',
    price: 990,
    image: 'https://images.unsplash.com/photo-1603204077809-d94dfcc8f353?w=400&h=400&fit=crop',
    inStock: true,
  },
  {
    id: '6',
    name: 'Leopard Candle Holder',
    brand: 'Nicobar',
    price: 4000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    inStock: false,
  },
  {
    id: '7',
    name: 'Sitala Candle',
    brand: 'Nicobar',
    price: 550,
    image: 'https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?w=400&h=400&fit=crop',
    inStock: true,
  },
  {
    id: '8',
    name: 'Line Art Hanchaha',
    brand: 'Best of Bharat',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    inStock: true,
  },
];

export const cartItems: CartProduct[] = [
  {
    id: '1',
    name: 'Manthitha Rug',
    brand: 'Jaipur Rugs',
    variant: '12 x 12 ft',
    price: 8000,
    originalPrice: 10000,
    discount: 20,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop',
    inStock: true,
    returnDays: 7,
  },
  {
    id: '2',
    name: 'Mimosa Metal Jar Wax Candle',
    brand: 'Ellementry',
    price: 3350,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop',
    inStock: true,
    returnDays: 7,
  },
  {
    id: '3',
    name: 'Handwoven Rug',
    brand: 'Jaipur Rugs',
    variant: '12 x 12 ft',
    price: 2899,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&h=400&fit=crop',
    inStock: false,
    returnDays: 7,
  },
];

export const collections = [
  {
    id: '1',
    name: 'Bar inspiration',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    productCount: 3,
    author: 'By me',
  },
  {
    id: '2',
    name: 'Vases we love',
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=400&fit=crop',
    productCount: 4,
    description: 'Discover the perfect vessels to showcase your style',
    author: 'Oker',
  },
];

export const brands = [
  {
    id: '1',
    name: 'Jaipur Rugs',
    logo: 'https://via.placeholder.com/40x40?text=JR',
    description: 'Shop luxury handmade rugs and handcrafted carpets from Jaipur Rugs India',
    followers: 1032,
    products: 300,
  },
  {
    id: '2',
    name: 'Ellementry',
    logo: 'https://via.placeholder.com/40x40?text=EL',
    description: 'Handcrafted home decor and kitchenware',
    followers: 856,
    products: 180,
  },
  {
    id: '3',
    name: 'Nicobar',
    logo: 'https://via.placeholder.com/40x40?text=NB',
    description: 'Contemporary lifestyle brand',
    followers: 2100,
    products: 420,
  },
];

export const influencers = [
  {
    id: '1',
    name: 'Naomi K',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'A curator of scandi spaces! Follow me for clean, modern home decor inspiration.',
    followers: 1032,
    posts: 4,
    collections: 2,
  },
];
