import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../redux/cartSlice'
import { createOrder } from '../services/api'

function Checkout() {
  const items = useSelector((state) => state.cart.items)
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()

  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [placedOrder, setPlacedOrder] = useState(null)

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )
  const shipping = totalPrice > 999 ? 0 : 49
  const grandTotal = totalPrice + shipping

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Name is required'
    if (!/^[6-9]\d{9}$/.test(form.phone))
      newErrors.phone = 'Enter a valid 10 digit mobile number'
    if (!form.address.trim()) newErrors.address = 'Address is required'
    if (!form.city.trim()) newErrors.city = 'City is required'
    if (!form.state.trim()) newErrors.state = 'State is required'
    if (!/^\d{6}$/.test(form.pincode))
      newErrors.pincode = 'Enter a valid 6 digit pincode'
    return newErrors
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setServerError('')

    if (items.length === 0) {
      setServerError('Your cart is empty.')
      return
    }

    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    try {
      const order = await createOrder({
        orderItems: items.map((item) => ({
          product: item._id || item.id,
          quantity: item.quantity,
        })),
        shippingAddress: form,
        paymentMethod,
        shippingPrice: shipping,
        totalPrice: grandTotal,
      })

      setPlacedOrder(order)
      dispatch(clearCart())
    } catch (err) {
      if (err.response?.status === 401) {
        setServerError('Session expire ho gaya. Dobara login karo.')
      } else {
        setServerError(
          err.response?.data?.message ||
            'Server se connect nahi ho paaya. Backend check karo.'
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  // 1. Order placed
  if (placedOrder) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Order Placed Successfully!
        </h1>
        <p className="mb-1">
          Order ID: <b>{placedOrder._id}</b>
        </p>
        <p className="mb-1">
          Total: <b>₹{placedOrder.totalPrice ?? grandTotal}</b> (
          <b>{placedOrder.paymentMethod || paymentMethod}</b>)
        </p>
        <p className="text-gray-600 mb-6">Thank you for shopping with us.</p>
        <div className="flex justify-center gap-3 flex-wrap">
          <Link
            to="/my-orders"
            className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
          >
            View My Orders
          </Link>
          <Link
            to="/products"
            className="border border-gray-400 px-6 py-2 rounded font-semibold hover:bg-gray-100"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  // 2. Not logged in
  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-3">Please login to checkout</h1>
        <Link
          to="/login"
          className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
        >
          Go to Login
        </Link>
      </div>
    )
  }

  // 3. Empty cart
  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-3">Your cart is empty</h1>
        <Link
          to="/products"
          className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  // 4. Checkout form & summary
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      <form onSubmit={handlePlaceOrder} className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold mb-2">Shipping Details</h1>

        {serverError && (
          <div className="p-3 rounded bg-red-100 text-red-700 text-sm">
            {serverError}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
          {errors.fullName && (
            <p className="text-red-600 text-xs mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Mobile Number</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
          {errors.phone && (
            <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <textarea
            name="address"
            rows="3"
            value={form.address}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
          {errors.address && (
            <p className="text-red-600 text-xs mt-1">{errors.address}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            {errors.city && (
              <p className="text-red-600 text-xs mt-1">{errors.city}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">State</label>
            <input
              type="text"
              name="state"
              value={form.state}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            {errors.state && (
              <p className="text-red-600 text-xs mt-1">{errors.state}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Pincode</label>
            <input
              type="text"
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            {errors.pincode && (
              <p className="text-red-600 text-xs mt-1">{errors.pincode}</p>
            )}
          </div>
        </div>

        <div className="pt-2">
          <h2 className="text-lg font-bold mb-2">Payment Method</h2>
          <div className="space-y-2">
            <label className="flex items-center gap-3 border rounded p-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === 'COD'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div>
                <p className="font-medium text-sm">Cash on Delivery (COD)</p>
                <p className="text-xs text-gray-500">
                  Pay in cash when your order arrives
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 border rounded p-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="UPI"
                checked={paymentMethod === 'UPI'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div>
                <p className="font-medium text-sm">UPI</p>
                <p className="text-xs text-gray-500">
                  Google Pay, PhonePe, Paytm, or any UPI app
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 border rounded p-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="CARD"
                checked={paymentMethod === 'CARD'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div>
                <p className="font-medium text-sm">Credit / Debit Card</p>
                <p className="text-xs text-gray-500">
                  Visa, Mastercard, RuPay
                </p>
              </div>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-60 py-3 rounded font-semibold"
        >
          {submitting ? 'Placing Order...' : `Place Order (₹${grandTotal})`}
        </button>
      </form>

      <div className="border rounded p-4 h-fit space-y-3">
        <h2 className="text-lg font-bold">Order Summary</h2>
        <div className="space-y-2 text-sm">
          {items.map((item) => (
            <div key={item._id || item.id} className="flex justify-between">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>
        <hr />
        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>₹{totalPrice}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Payment</span>
          <span className="font-medium">{paymentMethod}</span>
        </div>
        <hr />
        <div className="flex justify-between font-bold text-base">
          <span>Total</span>
          <span>₹{grandTotal}</span>
        </div>
      </div>
    </div>
  )
}

export default Checkout