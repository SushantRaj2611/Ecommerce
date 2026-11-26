import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="text-6xl font-bold text-yellow-500 mb-3">404</h1>
      <p className="text-lg text-gray-600 mb-6">Page not found</p>
      <Link
        to="/"
        className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
      >
        Go Home
      </Link>
    </div>
  )
}

export default NotFound