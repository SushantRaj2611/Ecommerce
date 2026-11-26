import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from '../redux/cartSlice'

function Cart() {
  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-3">Your cart is empty</h1>
        <Link
          to="/products"
          className="inline-block bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <button
          onClick={() => dispatch(clearCart())}
          className="text-red-600 text-sm underline"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white p-4 rounded shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-600">₹{item.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(decreaseQty(item.id))}
                className="w-8 h-8 border rounded hover:bg-gray-100"
              >
                -
              </button>
              <span className="w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => dispatch(increaseQty(item.id))}
                className="w-8 h-8 border rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <p className="w-24 text-right font-semibold">
              ₹{item.price * item.quantity}
            </p>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-red-600 hover:text-red-800"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-100 p-4 rounded flex justify-between items-center">
        <p className="text-xl font-bold">Total: ₹{totalPrice}</p>
        <button className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold">
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}

export default Cart