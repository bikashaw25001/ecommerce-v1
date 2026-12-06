
import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    localStorage.setItem('token', '456985')
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-center text-indigo-600">
          Zen<span className="text-gray-900">Shop.</span>
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
          Welcome Back!
        </h2>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Login to continue shopping with ZenShop.
        </p>

        {/* Static Login Form */}
        <div className="space-y-5">

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>

        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?
          <span className="text-indigo-600 font-semibold ml-1 cursor-pointer">
            Sign Up
          </span>
        </p>

      </div>
    </div>
  )
}

export default Login
