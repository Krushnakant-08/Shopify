import mongoose from "mongoose"
import Product from "../models/Product"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce"

const sampleProducts = [
  {
    title: "Premium Wireless Headphones",
    description:
      "High-quality wireless headphones with active noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 299.99,
    images: ["/wireless-headphones.png"],
    inventory: 50,
    slug: "premium-wireless-headphones",
    category: "Electronics",
  },
  {
    title: "Smart Fitness Watch",
    description:
      "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring, GPS, and sleep tracking.",
    price: 199.99,
    images: ["/fitness-watch.png"],
    inventory: 75,
    slug: "smart-fitness-watch",
    category: "Electronics",
  },
  {
    title: "Organic Cotton T-Shirt",
    description:
      "Comfortable and sustainable organic cotton t-shirt available in multiple colors. Perfect for everyday wear.",
    price: 29.99,
    images: ["/cotton-tshirt.png"],
    inventory: 200,
    slug: "organic-cotton-tshirt",
    category: "Clothing",
  },
  {
    title: "Leather Laptop Bag",
    description:
      "Professional leather laptop bag with multiple compartments. Fits laptops up to 15 inches. Durable and stylish.",
    price: 149.99,
    images: ["/leather-laptop-bag.jpg"],
    inventory: 30,
    slug: "leather-laptop-bag",
    category: "Accessories",
  },
  {
    title: "Stainless Steel Water Bottle",
    description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free.",
    price: 34.99,
    images: ["/reusable-water-bottle.png"],
    inventory: 150,
    slug: "stainless-steel-water-bottle",
    category: "Accessories",
  },
  {
    title: "Yoga Mat Pro",
    description: "Premium non-slip yoga mat with extra cushioning. Eco-friendly materials and includes carrying strap.",
    price: 59.99,
    images: ["/rolled-yoga-mat.png"],
    inventory: 100,
    slug: "yoga-mat-pro",
    category: "Sports",
  },
]

async function seedProducts() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log("Connected to MongoDB")

    // Clear existing products
    await Product.deleteMany({})
    console.log("Cleared existing products")

    // Insert sample products
    await Product.insertMany(sampleProducts)
    console.log(`Seeded ${sampleProducts.length} products`)

    await mongoose.connection.close()
    console.log("Database connection closed")
  } catch (error) {
    console.error("Error seeding products:", error)
    process.exit(1)
  }
}

seedProducts()
