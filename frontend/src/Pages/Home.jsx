import { Link } from 'react-router-dom'
import { FaTruck, FaShieldAlt, FaUndo } from 'react-icons/fa'
import ProductCard from '../Components/productCard'
import products from '../data/products'

function Home() {
  const featured = products.slice(0, 4)

  const features = [
    { icon: <FaTruck size={26} />, title: 'Free Shipping', text: 'On orders above ₹999' },
    { icon: <FaShieldAlt size={26} />, title: 'Secure Payment', text: '100% safe checkout' },
    { icon: <FaUndo size={26} />, title: 'Easy Returns', text: '7 days return policy' },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 text-center">
          <p className="text-yellow-400 font-medium tracking-widest uppercase text-sm mb-3">
            New Collection 2026
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
            Shop Smart. <span className="text-yellow-400">Live Better.</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
            Best products at the best prices, delivered to your door.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/products"
              className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
            >
              Shop Now
            </Link>
            <Link
              to="/register"
              className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Join Free
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-xl shadow-lg grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-4 p-5">
              <span className="text-yellow-500">{f.icon}</span>
              <div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
          <Link to="/products" className="text-yellow-600 font-medium hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home