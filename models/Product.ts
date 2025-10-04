import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface IProduct extends Document {
  title: string
  description: string
  price: number
  images: string[]
  inventory: number
  slug: string
  category: string
  createdAt: Date
}

const ProductSchema = new Schema<IProduct>({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Description is required"],
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
    min: 0,
  },
  images: {
    type: [String],
    default: [],
  },
  inventory: {
    type: Number,
    required: [true, "Inventory is required"],
    min: 0,
    default: 0,
  },
  slug: {
    type: String,
    required: [true, "Slug is required"],
    unique: true,
    lowercase: true,
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema)

export default Product
