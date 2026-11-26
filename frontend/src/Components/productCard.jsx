import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FaShoppingCart } from 'react-icons/fa'
import { addToCart } from '../redux/cartSlice'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  return (
    <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 bg-gray-900/80 text-white text-xs px-3 py-1 rounded-full">
          {product.category}
        </span>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg text-gray-800 group-hover:text-yellow-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <p className="text-xl font-bold">₹{product.price}</p>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 active:scale-95 transition px-4 py-2 rounded-lg font-medium text-sm"
          >
            <FaShoppingCart /> Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard