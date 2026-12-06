
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Zen<span className="text-indigo-500">Shop.</span>
            </h2>

            <p className="text-sm leading-7 text-gray-400">
              Discover quality products at amazing prices.
              Shop smarter, live better with ZenShop.
            </p>

            <div className="flex gap-4 mt-5 text-xl">
              <a href="#" className="hover:text-indigo-400 transition">ⓕ</a>
              <a href="#" className="hover:text-indigo-400 transition">◎</a>
              <a href="#" className="hover:text-indigo-400 transition">𝕏</a>
              <a href="#" className="hover:text-indigo-400 transition">▶</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-indigo-400">Home</Link></li>
              <li><Link to="/shop" className="hover:text-indigo-400">Shop</Link></li>
              <li><Link to="/categories" className="hover:text-indigo-400">Categories</Link></li>
              <li><Link to="/about" className="hover:text-indigo-400">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-400">Contact Us</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link to="/faq" className="hover:text-indigo-400">FAQs</Link></li>
              <li><Link to="/shipping" className="hover:text-indigo-400">Shipping Policy</Link></li>
              <li><Link to="/returns" className="hover:text-indigo-400">Return Policy</Link></li>
              <li><Link to="/privacy" className="hover:text-indigo-400">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-indigo-400">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Newsletter
            </h3>

            <p className="text-sm text-gray-400 mb-4">
              Subscribe to get updates about new products and exclusive offers.
            </p>

            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none focus:border-indigo-500"
              />

              <button
                type="button"
                className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-12 pt-6">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-sm text-gray-500 text-center">
              © {new Date().getFullYear()} ZenShop. All rights reserved.
            </p>

            <div className="flex gap-5 text-sm text-gray-400">
              <span>Secure Payments</span>
              <span>Fast Delivery</span>
              <span>Easy Returns</span>
            </div>

          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
