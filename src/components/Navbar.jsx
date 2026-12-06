
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [token, setToken] = useState(
    localStorage.getItem('token')
  )

  // Update Cart Count
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(
        localStorage.getItem('cart')
      ) || []

      const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
      )

      setCartCount(count)
    }

    updateCartCount()

    window.addEventListener('cartUpdated', updateCartCount)
    window.addEventListener('storage', updateCartCount)

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount)
      window.removeEventListener('storage', updateCartCount)
    }
  }, [])

  // Update Login Status
  useEffect(() => {
    const updateToken = () => {
      setToken(localStorage.getItem('token'))
    }

    window.addEventListener('storage', updateToken)

    return () => {
      window.removeEventListener('storage', updateToken)
    }
  }, [])

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setMenuOpen(false)
    navigate('/login', { replace: true })
  }

  // Close Mobile Menu
  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="text-3xl font-extrabold text-indigo-600"
          >
            Zen<span className="text-gray-900">Shop.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">

            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">
              Home
            </Link>

            <Link to="/shop" className="text-gray-700 hover:text-indigo-600 font-medium">
              Shop
            </Link>

            <Link to="/categories" className="text-gray-700 hover:text-indigo-600 font-medium">
              Categories
            </Link>

            <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">
              About
            </Link>

            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">
              Contact
            </Link>

          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-5">

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="text-2xl text-gray-700 hover:text-indigo-600 transition"
              title="Wishlist"
            >
              ♡
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-2xl text-gray-700 hover:text-indigo-600 transition"
              title="Shopping Cart"
            >
              🛒

              <span className="absolute -top-2 -right-3 bg-indigo-600 text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                {cartCount}
              </span>

            </Link>

            {/* Login / Logout */}
            {token ? (

              <button
                onClick={handleLogout}
                className="hidden sm:block bg-red-500 text-white px-5 py-2 rounded-full hover:bg-red-600 transition font-medium"
              >
                Logout
              </button>

            ) : (

              <Link
                to="/login"
                className="hidden sm:block bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition font-medium"
              >
                Login
              </Link>

            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-2xl text-gray-700"
            >
              {menuOpen ? '✕' : '☰'}
            </button>

          </div>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (

          <div className="md:hidden flex flex-col gap-5 py-6 border-t border-gray-100">

            <Link onClick={closeMenu} to="/" className="text-gray-700 hover:text-indigo-600">
              Home
            </Link>

            <Link onClick={closeMenu} to="/shop" className="text-gray-700 hover:text-indigo-600">
              Shop
            </Link>

            <Link onClick={closeMenu} to="/categories" className="text-gray-700 hover:text-indigo-600">
              Categories
            </Link>

            <Link onClick={closeMenu} to="/about" className="text-gray-700 hover:text-indigo-600">
              About
            </Link>

            <Link onClick={closeMenu} to="/contact" className="text-gray-700 hover:text-indigo-600">
              Contact
            </Link>

            <Link onClick={closeMenu} to="/cart" className="text-gray-700 hover:text-indigo-600">
              Shopping Cart ({cartCount})
            </Link>

            {token ? (

              <button
                onClick={handleLogout}
                className="text-left text-red-500 font-medium"
              >
                Logout
              </button>

            ) : (

              <Link
                onClick={closeMenu}
                to="/login"
                className="text-indigo-600 font-semibold"
              >
                Login
              </Link>

            )}

          </div>

        )}

      </div>

    </nav>
  )
}

export default Navbar
