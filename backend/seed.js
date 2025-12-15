const mongoose = require('mongoose');
require('dotenv').config();

// Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

// Sample products
const sampleProducts = [
  {
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system',
    price: 99999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300',
    stock: 25
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android flagship with S Pen, 200MP camera, and AI features',
    price: 89999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300',
    stock: 30
  },
  {
    name: 'MacBook Pro M3',
    description: '14-inch laptop with M3 chip, 16GB RAM, 512GB SSD, stunning Liquid Retina XDR display',
    price: 169999,
    category: 'Computers',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300',
    stock: 15
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Industry-leading noise canceling wireless headphones with exceptional sound quality',
    price: 29999,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300',
    stock: 40
  },
  {
    name: 'Apple Watch Series 9',
    description: 'Advanced health and fitness smartwatch with Always-On Retina display',
    price: 41999,
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=300',
    stock: 35
  },
  {
    name: 'iPad Air',
    description: '10.9-inch tablet with M1 chip, perfect for creativity and productivity',
    price: 59999,
    category: 'Tablets',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300',
    stock: 20
  },
  {
    name: 'Canon EOS R6',
    description: 'Professional mirrorless camera with 20MP full-frame sensor and advanced autofocus',
    price: 199999,
    category: 'Cameras',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300',
    stock: 10
  },
  {
    name: 'PlayStation 5',
    description: 'Next-gen gaming console with ultra-high speed SSD and stunning graphics',
    price: 49999,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300',
    stock: 18
  },
  {
    name: 'LG OLED TV 55"',
    description: '4K Smart TV with self-lit OLED pixels for perfect black and infinite contrast',
    price: 119999,
    category: 'TV & Home',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300',
    stock: 12
  },
  {
    name: 'Dyson V15 Detect',
    description: 'Cordless vacuum with laser dust detection and LCD screen',
    price: 54999,
    category: 'Home Appliances',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=300',
    stock: 22
  },
  {
    name: 'Nike Air Max 270',
    description: 'Comfortable lifestyle sneakers with Max Air cushioning',
    price: 12995,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300',
    stock: 50
  },
  {
    name: 'Kindle Paperwhite',
    description: 'Waterproof e-reader with 6.8" display and adjustable warm light',
    price: 13999,
    category: 'Books & Media',
    image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=300',
    stock: 45
  },
  {
    name: 'Bose QuietComfort Earbuds II',
    description: 'Premium wireless earbuds with personalized noise cancellation and rich audio',
    price: 24999,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300',
    stock: 55
  },
  {
    name: 'DJI Mini 3 Pro',
    description: 'Lightweight foldable drone with 4K HDR video and extended battery life',
    price: 74999,
    category: 'Cameras',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300',
    stock: 8
  },
  {
    name: 'Samsung Galaxy Watch 6',
    description: 'Advanced smartwatch with health monitoring, GPS, and personalized heart rate zones',
    price: 28999,
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300',
    stock: 38
  },
  {
    name: 'Asus ROG Gaming Laptop',
    description: 'Powerful gaming laptop with RTX 4060, 16GB RAM, 165Hz display',
    price: 124999,
    category: 'Computers',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300',
    stock: 14
  },
  {
    name: 'GoPro HERO 12 Black',
    description: 'Ultimate action camera with 5.3K video, HyperSmooth stabilization, and waterproof design',
    price: 44999,
    category: 'Cameras',
    image: 'https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=300',
    stock: 28
  }
];

async function seedProducts() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing products (optional)
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Added ${products.length} sample products`);

    console.log('\n📦 Products added:');
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - ₹${product.price}`);
    });

    console.log('\n✨ Database seeding completed successfully!');
    console.log('🚀 You can now browse products in your store');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seeding function
seedProducts();
