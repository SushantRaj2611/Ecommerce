import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import { getProductById } from '../services/api'

function ProductDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()

  const [product, setProduct] = useState(null)
  const [loadedId, setLoadedId] = useState(null)

  useEffect(() => {
    let ignore = false // tez click karne par purana response naye ko na bigade

    getProductById(id)
      .then((data) => {
        if (!ignore) setProduct(data)
      })
      .catch(() => {
        if (!ignore) setProduct(null)
      })
      .finally(() => {
        if (!ignore) setLoadedId(id)
      })

    return () => {
      ignore = true
    }
  }, [id])

  const loading = loadedId !== id

  if (loading) {
    return <p className="text-center py-20">Loading...</p>
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <p className="mb-4">Product not found.</p>
        <Link to="/products" className="text-blue-600 underline">
          Back to products
        </Link>
      </div>
    )
  }

  const outOfStock = product.stock !== undefined && product.stock < 1

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/products" className="text-blue-600 underline text-sm">
        ← Back to products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mt-6">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null
            e.target.src = '/images/products/placeholder.jpg'
          }}
          className="w-full rounded-lg shadow bg-white object-contain"
        />

        <div>
          <p className="text-sm text-gray-500">{product.category}</p>
          <h1 className="text-3xl font-bold mt-1">{product.name}</h1>
          <p className="text-2xl font-bold mt-4">₹{product.price}</p>

          {product.rating > 0 && (
            <p className="text-sm text-gray-600 mt-2">⭐ {product.rating} / 5</p>
          )}

          <p className="text-gray-700 mt-4">{product.description}</p>

          <p className={`mt-4 text-sm font-medium ${outOfStock ? 'text-red-600' : 'text-green-600'}`}>
            {outOfStock ? 'Out of stock' : `In stock (${product.stock} available)`}
          </p>

          <button
            onClick={() => dispatch(addToCart(product))}
            disabled={outOfStock}
            className="mt-6 bg-yellow-400 hover:bg-yellow-500 px-8 py-3 rounded font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail