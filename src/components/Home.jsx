
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  // Cart State
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem('cart')) || []
  )

  // Login Protection
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      navigate('/login', { replace: true })
    }
  }, [navigate])

  // Fetch Products
  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(
          'https://dummyjson.com/products'
        )

        setData(res.data.products)
      } catch (error) {
        console.log('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    getProducts()
  }, [])

  // Search Products
  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  // Add to Cart
  const handleAddToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem('cart')) || []

    const existing = existingCart.find(
      (item) => item.id === product.id
    )

    let updatedCart

    if (existing) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: 1 }
      ]
    }

    // Save Cart
    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    )

    // Update Home State
    setCart(updatedCart)

    // Notify Navbar
    window.dispatchEvent(new Event('cartUpdated'))
  }

  // Cart Count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white">

        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-10">

          <div className="max-w-xl">

            <span className="bg-indigo-500 px-4 py-2 rounded-full text-sm">
              Welcome to ZenShop
            </span>

            <h1 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
              Shop Smart.
              <br />
              Live Better.
            </h1>

            <p className="text-indigo-100 mt-5 text-lg">
              Discover amazing products, exclusive deals and
              everything you need in one place.
            </p>

            <a
              href="#products"
              className="inline-block mt-8 bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Explore Products →
            </a>

          </div>

          <div className="text-[150px] md:text-[220px]">
            🛍️
          </div>

        </div>

      </section>

      {/* Products Section */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-6 py-16"
      >

        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-8">

          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Our Products
            </h2>

            <p className="text-gray-500 mt-2">
              Explore our latest collection
            </p>
          </div>

          <Link
            to="/cart"
            className="bg-indigo-100 text-indigo-700 px-5 py-3 rounded-xl font-semibold hover:bg-indigo-200 transition"
          >
            🛒 Cart ({cartCount})
          </Link>

        </div>

        {/* Search Bar */}
        <div className="mb-10">

          <input
            type="text"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
          />

        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20 text-xl text-indigo-600">
            Loading Products...
          </div>
        )}

        {/* API Error */}
        {!loading && data.length === 0 && (
          <div className="text-center py-20 text-red-500">
            Unable to load products. Please try again.
          </div>
        )}

        {/* Product Cards */}
        {!loading && data.length > 0 && filteredData.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {filteredData.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group"
              >

                {/* Product Image */}
                <div className="h-56 bg-white overflow-hidden p-4">

                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-contain group-hover:scale-110 transition duration-500"
                  />

                </div>

                {/* Product Details */}
                <div className="p-5">

                  <p className="text-xs text-indigo-600 font-semibold uppercase">
                    {product.category}
                  </p>

                  <h3 className="font-semibold text-lg text-gray-800 mt-2 line-clamp-1">
                    {product.title}
                  </h3>

                  <p className="text-yellow-500 mt-2">
                    ⭐ {product.rating}
                  </p>

                  <div className="flex items-center gap-3 mt-3">

                    <span className="text-indigo-600 font-bold text-xl">
                      ₹{product.price}
                    </span>

                    <span className="text-green-600 text-sm font-medium">
                      {Math.round(product.discountPercentage)}% OFF
                    </span>

                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-5">

                    <Link
                      to={`/product/${product.id}`}
                      className="flex-1 text-center border border-indigo-600 text-indigo-600 py-2 rounded-lg hover:bg-indigo-50 transition text-sm font-medium"
                    >
                      Details
                    </Link>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                    >
                      Add to Cart
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* No Products Found */}
        {!loading && data.length > 0 && filteredData.length === 0 && (

          <div className="text-center py-20">

            <div className="text-6xl mb-5">🔍</div>

            <h3 className="text-2xl font-bold text-gray-700">
              No Products Found!
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching with another product name.
            </p>

            <button
              onClick={() => setSearch('')}
              className="mt-5 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
            >
              Clear Search
            </button>

          </div>

        )}

      </section>

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="bg-gray-900 rounded-3xl p-10 md:p-16 text-center text-white">

          <p className="text-indigo-400 font-semibold tracking-widest uppercase">
            Limited Time Offer
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Upgrade Your Lifestyle!
          </h2>

          <p className="text-gray-400 mt-4">
            Get amazing deals on your favourite products.
          </p>

          <a
            href="#products"
            className="inline-block mt-8 bg-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition"
          >
            Shop Now →
          </a>

        </div>

      </section>

    </div>
  )
}

export default Home
