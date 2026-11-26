import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

// Login ke baad har request ke saath token apne aap jaayega
API.interceptors.request.use((config) => {
  try {
    const user = JSON.parse(localStorage.getItem('user'))
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`
    }
  } catch {
    // localStorage kharab ho to ignore karo
  }
  return config
})

// MongoDB ka _id frontend ke id mein badalna
const mapProduct = (p) => ({
  id: p._id,
  name: p.name,
  price: p.price,
  category: p.category,
  image: p.image,
  description: p.description,
  rating: p.rating,
  stock: p.stock,
})

// Products
export const getProducts = async (params = {}) => {
  const { data } = await API.get('/products', { params })
  return data.map(mapProduct)
}

export const getProductById = async (id) => {
  const { data } = await API.get(`/products/${id}`)
  return mapProduct(data)
}

export const getCategories = async () => {
  const { data } = await API.get('/products/categories')
  return data
}

// Auth
export const registerUser = async (body) => {
  const { data } = await API.post('/auth/register', body)
  return data
}

export const loginUser = async (body) => {
  const { data } = await API.post('/auth/login', body)
  return data
}

// Orders
export const createOrder = async (body) => {
  const { data } = await API.post('/orders', body)
  return data
}

export const getMyOrders = async () => {
  const { data } = await API.get('/orders/myorders')
  return data
}

export default API