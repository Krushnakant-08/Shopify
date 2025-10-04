"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ProductForm } from "@/components/admin/product-form"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"
import { Plus, Pencil, Trash2 } from "lucide-react"
import type { IProduct } from "@/models/Product"

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [products, setProducts] = useState<IProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<IProduct | undefined>()

  useEffect(() => {
    if (!authLoading && (!user || !user.isAdmin)) {
      router.push("/")
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (user?.isAdmin) {
      fetchProducts()
    }
  }, [user])

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products")
      const data = await res.json()
      setProducts(data.products || [])
    } catch (error) {
      console.error("Failed to fetch products:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        fetchProducts()
      }
    } catch (error) {
      console.error("Failed to delete product:", error)
    }
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setEditingProduct(undefined)
    fetchProducts()
  }

  if (authLoading || !user?.isAdmin) {
    return null
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          {!showForm && (
            <Button onClick={() => setShowForm(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          )}
        </div>

        {showForm && (
          <div className="mb-8">
            <ProductForm
              product={editingProduct}
              onSuccess={handleFormSuccess}
              onCancel={() => {
                setShowForm(false)
                setEditingProduct(undefined)
              }}
            />
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-muted-foreground">Loading products...</div>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <Card key={product._id.toString()}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                      <p className="text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
                      <div className="flex gap-4 text-sm">
                        <span>
                          <strong>Price:</strong> ${product.price.toFixed(2)}
                        </span>
                        <span>
                          <strong>Inventory:</strong> {product.inventory}
                        </span>
                        <span>
                          <strong>Category:</strong> {product.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          setEditingProduct(product)
                          setShowForm(true)
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => handleDelete(product._id.toString())}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
