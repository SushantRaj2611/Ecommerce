import data from './dummyProducts.json'

const products = data.products.map((p) => ({
  id: p.id,
  name: p.title,
  price: Math.round(p.price * 85), // dollar se rupees (approx)
  category: p.category,
  image: p.thumbnail,
  description: p.description,
  rating: p.rating,
}))

export default products