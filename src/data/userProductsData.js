export const categoryData = [
  { id: 'all', label: 'All Categories', icon: 'LayoutGrid' },
  { id: 'toys', label: 'Toys & Hobbies', icon: 'Gamepad2' },
  { id: 'home-garden', label: 'Home & Garden', icon: 'Home' },
  { id: 'tools', label: 'Home Improvements & Tools', icon: 'Wrench' },
  { id: 'outdoors', label: 'Outdoors', icon: 'Trees' },
  { id: 'sports', label: 'Sports & Fitness', icon: 'Dumbbell' },
  { id: 'pets', label: 'Pets', icon: 'PawPrint' },
  { id: 'electronics', label: 'Electronics, Ice & Gadgets', icon: 'Cpu' },
  { id: 'clothing', label: 'Clothing, Shoes & Jewelry', icon: 'Shirt' },
  { id: 'personal', label: 'Personal Care', icon: 'Sparkles' },
];

export const suppliersData = ['All Suppliers', 'ECOMBUILDS', 'BUILDSECO', 'GREENCO', 'LIGHTCO'];

export const productsData = [
  { id: 1, name: '2 Seater Sofa with USB Ports & Cup Holders', category: 'home-garden', categoryLabel: 'Furniture', price: 99.00, profitPerUnit: 19.00, rating: 4.4, reviews: 22000, isNew: true, stock: 'In Stock', supplier: 'ECOMBUILDS', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop' },
  { id: 2, name: '3 Seater Sofa with USB Ports & Cup Holders', category: 'home-garden', categoryLabel: 'Furniture', price: 384.99, profitPerUnit: 16.00, rating: 4.8, reviews: 124, isNew: true, stock: 'In Stock', supplier: 'ECOMBUILDS', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop' },
  { id: 3, name: 'Ergonomic Office Chair with Lumbar Support', category: 'tools', categoryLabel: 'Office', price: 249.00, profitPerUnit: 45.00, rating: 4.6, reviews: 8900, isNew: false, stock: 'In Stock', supplier: 'BUILDSECO', image: 'https://images.unsplash.com/photo-1541558869434-2840d308329a?w=400&h=300&fit=crop' },
  // ... (refer to prompt for full list)
];

export const productDetailData = {
  id: 2,
  name: '3 Seater Sofa with USB Ports & Cup Holders',
  breadcrumb: ['Home Goods', 'Furniture'],
  price: 384.99,
  rating: 4.8,
  reviews: 124,
  profitPerUnit: 16.00,
  marginPercent: 4,
  images: [
    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=450&fit=crop',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&h=150&fit=crop',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=200&h=150&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=150&fit=crop',
  ],
  perks: [
    { icon: 'Zap', color: 'green', title: 'Fast Shipping', desc: 'Get your orders delivered quickly and reliably' },
    { icon: 'ShieldCheck', color: 'orange', title: 'Quality Assured', desc: 'Every product is carefully checked to meet high standards.' },
    { icon: 'RotateCcw', color: 'blue', title: 'Easy Returns', desc: 'Quick and easy return process, no stress involved.' },
  ],
  description: `Discover the comfort of the three seater sofa, where convenience meets cosiness...`, // Shorthand for brevity
};