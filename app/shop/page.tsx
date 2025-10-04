import { Navbar } from "@/components/navbar"
import { ProductGrid } from "@/components/product-grid"

export default function ShopPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Shop All Products</h1>
        <ProductGrid />
      </main>
    </div>
  )
}
