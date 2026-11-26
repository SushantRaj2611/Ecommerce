import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa'
import { logout } from '../redux/authSlice'

function Navbar() {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  )
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()

  return (
    <nav className="bg-gray-900/95 backdrop-blur text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-yellow-400">
          sushant kart
        </Link>

        {/* Search bar (desktop par dikhega) */}
        <div className="hidden md:flex flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-3 py-2 rounded-l bg-white text-black outline-none"
          />
          <button className="bg-yellow-400 text-black px-4 rounded-r">
            <FaSearch />
          </button>
        </div>

        {/* Links */}
        <div className="flex items-center gap-5">
          <Link to="/products" className="hover:text-yellow-400">
            Products
          </Link>

          {/* Yahan badlav: user ho to naam + Logout, warna Login link */}
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline">Hi, {user.name}</span>
              <button
                onClick={() => dispatch(logout())}
                className="hover:text-yellow-400"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-1 hover:text-yellow-400">
              <FaUser /> <span className="hidden sm:inline">Login</span>
            </Link>
          )}

          <Link to="/cart" className="relative hover:text-yellow-400">
            <FaShoppingCart size={22} />
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs rounded-full px-1.5">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar