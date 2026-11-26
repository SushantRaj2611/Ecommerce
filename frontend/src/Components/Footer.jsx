import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-2">SUSHANT KART</h3>
          <p className="text-sm">Your one-stop shop for everything you need.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/products" className="hover:text-yellow-400">Products</Link></li>
            <li><Link to="/cart" className="hover:text-yellow-400">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Contact</h4>
          <p className="text-sm">rajsushant162@GMAIL.COM</p>
        </div>
      </div>

      <p className="text-center text-sm py-3 border-t border-gray-700">
        © 2026 Sushant. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer