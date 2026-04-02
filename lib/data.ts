export interface Seller {
  name: string
  logo: string
  price: number
  originalPrice: number
  discount: number
  inStock: boolean
  deliveryDays: number
}

export interface PriceHistoryPoint {
  date: string
  price: number
}

export interface Product {
  id: string
  name: string
  category: string
  image: string
  rating: number
  reviews: number
  currentPrice: number
  originalPrice: number
  savings: number
  description: string
  isBestDeal?: boolean
  priceHistory: PriceHistoryPoint[]
  sellers: Seller[]
}

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    category: 'Phones',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop',
    rating: 4.8,
    reviews: 12543,
    currentPrice: 149900,
    originalPrice: 159900,
    savings: 10000,
    description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and 5x optical zoom camera.',
    isBestDeal: true,
    priceHistory: [
      { date: 'Jan', price: 159900 },
      { date: 'Feb', price: 157900 },
      { date: 'Mar', price: 154900 },
      { date: 'Apr', price: 152900 },
      { date: 'May', price: 149900 },
      { date: 'Jun', price: 149900 },
    ],
    sellers: [
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 149900, originalPrice: 159900, discount: 6, inStock: true, deliveryDays: 2 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 151900, originalPrice: 159900, discount: 5, inStock: true, deliveryDays: 3 },
      { name: 'Croma', logo: '/sellers/croma.svg', price: 154900, originalPrice: 159900, discount: 3, inStock: true, deliveryDays: 4 },
    ],
  },
  {
    id: '2',
    name: 'Sony WH-1000XM5 Wireless',
    category: 'Headphones',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop',
    rating: 4.9,
    reviews: 8932,
    currentPrice: 24990,
    originalPrice: 34990,
    savings: 10000,
    description: 'Industry-leading noise cancellation with exceptional sound quality and 30-hour battery life.',
    isBestDeal: false,
    priceHistory: [
      { date: 'Jan', price: 34990 },
      { date: 'Feb', price: 32990 },
      { date: 'Mar', price: 29990 },
      { date: 'Apr', price: 27990 },
      { date: 'May', price: 26990 },
      { date: 'Jun', price: 24990 },
    ],
    sellers: [
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 24990, originalPrice: 34990, discount: 29, inStock: true, deliveryDays: 1 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 25990, originalPrice: 34990, discount: 26, inStock: true, deliveryDays: 2 },
      { name: 'Croma', logo: '/sellers/croma.svg', price: 27990, originalPrice: 34990, discount: 20, inStock: false, deliveryDays: 5 },
    ],
  },
  {
    id: '3',
    name: 'Nike Air Jordan 1 Retro High',
    category: 'Shoes',
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop',
    rating: 4.7,
    reviews: 5621,
    currentPrice: 14995,
    originalPrice: 17995,
    savings: 3000,
    description: 'Iconic basketball sneaker with premium leather and classic colorway.',
    isBestDeal: true,
    priceHistory: [
      { date: 'Jan', price: 17995 },
      { date: 'Feb', price: 17995 },
      { date: 'Mar', price: 16995 },
      { date: 'Apr', price: 15995 },
      { date: 'May', price: 15495 },
      { date: 'Jun', price: 14995 },
    ],
    sellers: [
      { name: 'Myntra', logo: '/sellers/myntra.svg', price: 14995, originalPrice: 17995, discount: 17, inStock: true, deliveryDays: 3 },
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 15495, originalPrice: 17995, discount: 14, inStock: true, deliveryDays: 2 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 15995, originalPrice: 17995, discount: 11, inStock: true, deliveryDays: 4 },
    ],
  },
  {
    id: '4',
    name: 'The Ordinary Niacinamide 10%',
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    rating: 4.6,
    reviews: 23456,
    currentPrice: 590,
    originalPrice: 750,
    savings: 160,
    description: 'High-strength vitamin and mineral blemish formula for visible shine, texture, and pore size.',
    isBestDeal: false,
    priceHistory: [
      { date: 'Jan', price: 750 },
      { date: 'Feb', price: 720 },
      { date: 'Mar', price: 680 },
      { date: 'Apr', price: 650 },
      { date: 'May', price: 620 },
      { date: 'Jun', price: 590 },
    ],
    sellers: [
      { name: 'Nykaa', logo: '/sellers/nykaa.svg', price: 590, originalPrice: 750, discount: 21, inStock: true, deliveryDays: 3 },
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 620, originalPrice: 750, discount: 17, inStock: true, deliveryDays: 2 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 650, originalPrice: 750, discount: 13, inStock: true, deliveryDays: 4 },
    ],
  },
  {
    id: '5',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Phones',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop',
    rating: 4.7,
    reviews: 9876,
    currentPrice: 129999,
    originalPrice: 144999,
    savings: 15000,
    description: 'Galaxy AI is here. The ultimate flagship with built-in S Pen and 200MP camera.',
    isBestDeal: true,
    priceHistory: [
      { date: 'Jan', price: 144999 },
      { date: 'Feb', price: 142999 },
      { date: 'Mar', price: 139999 },
      { date: 'Apr', price: 134999 },
      { date: 'May', price: 132999 },
      { date: 'Jun', price: 129999 },
    ],
    sellers: [
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 129999, originalPrice: 144999, discount: 10, inStock: true, deliveryDays: 1 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 131999, originalPrice: 144999, discount: 9, inStock: true, deliveryDays: 2 },
      { name: 'Samsung', logo: '/sellers/samsung.svg', price: 134999, originalPrice: 144999, discount: 7, inStock: true, deliveryDays: 3 },
    ],
  },
  {
    id: '6',
    name: 'Apple AirPods Pro 2nd Gen',
    category: 'Headphones',
    image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop',
    rating: 4.8,
    reviews: 15678,
    currentPrice: 20990,
    originalPrice: 26900,
    savings: 5910,
    description: 'Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio.',
    isBestDeal: false,
    priceHistory: [
      { date: 'Jan', price: 26900 },
      { date: 'Feb', price: 25900 },
      { date: 'Mar', price: 24900 },
      { date: 'Apr', price: 22990 },
      { date: 'May', price: 21990 },
      { date: 'Jun', price: 20990 },
    ],
    sellers: [
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 20990, originalPrice: 26900, discount: 22, inStock: true, deliveryDays: 1 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 21490, originalPrice: 26900, discount: 20, inStock: true, deliveryDays: 2 },
      { name: 'Croma', logo: '/sellers/croma.svg', price: 22990, originalPrice: 26900, discount: 15, inStock: true, deliveryDays: 3 },
    ],
  },
  {
    id: '7',
    name: 'Adidas Ultraboost 23',
    category: 'Shoes',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop',
    rating: 4.5,
    reviews: 4532,
    currentPrice: 11999,
    originalPrice: 16999,
    savings: 5000,
    description: 'Responsive Boost midsole with Primeknit upper for ultimate comfort and style.',
    isBestDeal: false,
    priceHistory: [
      { date: 'Jan', price: 16999 },
      { date: 'Feb', price: 15999 },
      { date: 'Mar', price: 14999 },
      { date: 'Apr', price: 13999 },
      { date: 'May', price: 12999 },
      { date: 'Jun', price: 11999 },
    ],
    sellers: [
      { name: 'Myntra', logo: '/sellers/myntra.svg', price: 11999, originalPrice: 16999, discount: 29, inStock: true, deliveryDays: 3 },
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 12499, originalPrice: 16999, discount: 26, inStock: true, deliveryDays: 2 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 12999, originalPrice: 16999, discount: 24, inStock: false, deliveryDays: 5 },
    ],
  },
  {
    id: '8',
    name: 'CeraVe Moisturizing Cream',
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    rating: 4.7,
    reviews: 31245,
    currentPrice: 899,
    originalPrice: 1199,
    savings: 300,
    description: 'Developed with dermatologists. Contains essential ceramides and hyaluronic acid.',
    isBestDeal: true,
    priceHistory: [
      { date: 'Jan', price: 1199 },
      { date: 'Feb', price: 1099 },
      { date: 'Mar', price: 1049 },
      { date: 'Apr', price: 999 },
      { date: 'May', price: 949 },
      { date: 'Jun', price: 899 },
    ],
    sellers: [
      { name: 'Amazon', logo: '/sellers/amazon.svg', price: 899, originalPrice: 1199, discount: 25, inStock: true, deliveryDays: 1 },
      { name: 'Nykaa', logo: '/sellers/nykaa.svg', price: 949, originalPrice: 1199, discount: 21, inStock: true, deliveryDays: 3 },
      { name: 'Flipkart', logo: '/sellers/flipkart.svg', price: 999, originalPrice: 1199, discount: 17, inStock: true, deliveryDays: 4 },
    ],
  },
]

export const categories = ['All', 'Phones', 'Headphones', 'Shoes', 'Skincare']

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}
