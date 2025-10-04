import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            The complete platform to build your store.
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Your destination for quality products. Discover amazing deals and shop with confidence.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/shop">
              <Button size="lg">Explore Products</Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline">
                Get Started
              </Button>
            </Link>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Free Shipping</h3>
                <p className="text-muted-foreground">On orders over $50</p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Secure Payment</h3>
                <p className="text-muted-foreground">100% secure transactions</p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">24/7 Support</h3>
                <p className="text-muted-foreground">Dedicated customer service</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
