import mongoose from 'mongoose'
import Order from '../models/Order.js'
import Product from '../models/Product.js'

// POST /api/orders
export const createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress } = req.body

    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' })
    }

    const required = ['fullName', 'phone', 'address', 'city', 'state', 'pincode']
    for (const field of required) {
      if (!shippingAddress?.[field]) {
        return res.status(400).json({ message: `Shipping ${field} is required` })
      }
    }

    const ids = orderItems.map((i) => i.product)
    if (!ids.every((id) => mongoose.isValidObjectId(id))) {
      return res.status(400).json({ message: 'Invalid product id in items' })
    }

    const dbProducts = await Product.find({ _id: { $in: ids } })
    const items = []

    for (const item of orderItems) {
      const p = dbProducts.find((x) => x._id.toString() === String(item.product))
      if (!p) return res.status(404).json({ message: 'A product was not found' })

      const qty = Number(item.quantity)
      if (!Number.isInteger(qty) || qty < 1) {
        return res.status(400).json({ message: 'Invalid quantity' })
      }
      if (p.stock < qty) {
        return res.status(400).json({ message: `${p.name} is out of stock` })
      }

      items.push({
        product: p._id,
        name: p.name,
        image: p.image,
        price: p.price,
        quantity: qty,
      })
    }

    const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const shippingPrice = itemsPrice > 999 ? 0 : 49
    const totalPrice = itemsPrice + shippingPrice

    const order = await Order.create({
      user: req.user._id,
      orderItems: items,
      shippingAddress,
      paymentMethod: 'COD',
      itemsPrice,
      shippingPrice,
      totalPrice,
    })

    await Promise.all(
      items.map((i) =>
        Product.updateOne({ _id: i.product }, { $inc: { stock: -i.quantity } })
      )
    )

    res.status(201).json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET /api/orders/myorders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET /api/orders/:id (apna order ya admin)
export const getOrderById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order id' })
    }
    const order = await Order.findById(req.params.id).populate('user', 'name email')
    if (!order) return res.status(404).json({ message: 'Order not found' })

    const isOwner = order.user._id.toString() === req.user._id.toString()
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed to view this order' })
    }
    res.json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET /api/orders (admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// PUT /api/orders/:id/status (admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body
    const allowed = ['Placed', 'Shipped', 'Delivered', 'Cancelled']
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' })
    }
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order id' })
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}