import fs from 'fs'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import connectDB from './config/db.js'
import Product from './models/Product.js'
import User from './models/User.js'

dotenv.config()

const run = async () => {
  await connectDB()

  const raw = JSON.parse(
    fs.readFileSync(new URL('./data/dummyProducts.json', import.meta.url), 'utf-8')
  )

  const products = raw.products.map((p) => ({
    name: p.title,
    price: Math.round(p.price * 85), // dollar se rupees (approx)
    category: p.category,
    image: p.thumbnail,
    description: p.description,
    brand: p.brand || '',
    rating: p.rating,
    stock: p.stock,
  }))

  await Product.deleteMany()
  await Product.insertMany(products)
  console.log(`${products.length} products imported`)

  const adminEmail = 'admin@shopeasy.com'
  const exists = await User.findOne({ email: adminEmail })
  if (!exists) {
    await User.create({
      name: 'Admin',
      email: adminEmail,
      password: await bcrypt.hash('admin123', 10),
      role: 'admin',
    })
    console.log('Admin user created: admin@shopeasy.com / admin123')
  }

  await mongoose.connection.close()
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})