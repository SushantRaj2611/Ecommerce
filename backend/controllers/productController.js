import mongoose from 'mongoose'
import Product from '../models/Product.js'

// GET /api/products?search=phone&category=beauty
export const getProducts = async (req, res) => {
  try {
    const { search, category } = req.query
    const filter = {}

    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      filter.name = { $regex: safe, $options: 'i' }
    }
    if (category && category !== 'All') filter.category = category

    const products = await Product.find(filter).sort({ _id: 1 })
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET /api/products/categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Product.distinct('category')
    res.json(categories)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product id' })
    }
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// POST /api/products (admin)
export const createProduct = async (req, res) => {
  try {
    const { name, price, category, image, description, brand, stock } = req.body
    if (!name || price === undefined || !category) {
      return res.status(400).json({ message: 'Name, price and category are required' })
    }
    const product = await Product.create({
      name, price, category, image, description, brand, stock,
    })
    res.status(201).json(product)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// PUT /api/products/:id (admin)
export const updateProduct = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product id' })
    }
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// DELETE /api/products/:id (admin)
export const deleteProduct = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product id' })
    }
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Product deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}