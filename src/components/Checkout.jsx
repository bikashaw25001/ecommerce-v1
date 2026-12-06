
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Checkout() {
  const navigate = useNavigate()

  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem('cart')) || []
  )

  const [order, setOrder] = useState(null)

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    payment: 'Cash on Delivery'
  })

  // Login Protection
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login', { replace: true })
    }
  }, [navigate])

  // Calculate Total
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Handle Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Place Order
  const handlePlaceOrder = (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }

    const newOrder = {
      id: 'ZEN' + Date.now(),
      customer: form,
      products: cart,
      total: totalPrice,
      status: 'Confirmed',
      date: new Date().toLocaleString(),
      estimatedDelivery: new Date(
        Date.now() + 4 * 24 * 60 * 60 * 1000
      ).toDateString()
    }

    // Save Order
    const oldOrders =
      JSON.parse(localStorage.getItem('orders')) || []

    localStorage.setItem(
      'orders',
      JSON.stringify([newOrder, ...oldOrders])
    )

    // Clear Cart
    localStorage.setItem('cart', JSON.stringify([]))
    setCart([])

    window.dispatchEvent(new Event('cartUpdated'))

    // Show Order Status
    setOrder(newOrder)
  }

  // Fake Order Status
  useEffect(() => {
    if (!order) return

    const statuses = [
      'Confirmed',
      'Processing',
      'Shipped',
      'Delivered'
    ]

    let currentStep = 0

    const interval = setInterval(() => {
      currentStep++

      if (currentStep < statuses.length) {
        setOrder((prev) => ({
          ...prev,
          status: statuses[currentStep]
        }))
      } else {
        clearInterval(interval)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [order?.id])

  const statusSteps = [
    'Confirmed',
    'Processing',
    'Shipped',
    'Delivered'
  ]

  // Order Success Screen
  if (order) {
    const currentIndex = statusSteps.indexOf(order.status)

    return (
      <div className="min-h-screen bg-gray-50 py-16 px-5">

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8">

          <div className="text-center">

            <div className="text-6xl mb-5">🎉</div>

            <h1 className="text-3xl font-bold text-gray-900">
              Order Placed Successfully!
            </h1>

            <p className="text-gray-500 mt-3">
              Thank you for shopping with ZenShop.
            </p>

            <div className="bg-indigo-50 rounded-xl p-5 mt-7">
              <p className="text-gray-500 text-sm">
                Your Order ID
              </p>

              <h2 className="text-2xl font-bold text-indigo-600 mt-2">
                {order.id}
              </h2>
            </div>

          </div>

          {/* Order Details */}
          <div className="mt-8 space-y-3">

            <div className="flex justify-between">
              <span className="text-gray-500">Customer</span>
              <span className="font-semibold">{order.customer.name}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Total Amount</span>
              <span className="font-bold text-indigo-600">
                ₹{order.total.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Payment</span>
              <span className="font-semibold">
                {order.customer.payment}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Estimated Delivery</span>
              <span className="font-semibold text-sm">
                {order.estimatedDelivery}
              </span>
            </div>

          </div>

          {/* Tracking */}
          <div className="mt-10">

            <h2 className="text-xl font-bold mb-7">
              Order Tracking
            </h2>

            <div className="space-y-6">

              {statusSteps.map((step, index) => {

                const completed = index <= currentIndex

                return (
                  <div key={step} className="flex items-center gap-4">

                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        completed
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {completed ? '✓' : index + 1}
                    </div>

                    <div>
                      <p className={`font-semibold ${
                        completed ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        {step}
                      </p>

                      <p className="text-xs text-gray-400">
                        {index === 0 && 'Your order has been received'}
                        {index === 1 && 'Your order is being prepared'}
                        {index === 2 && 'Your order is on the way'}
                        {index === 3 && 'Your order has been delivered'}
                      </p>
                    </div>

                  </div>
                )
              })}

            </div>

            <div className="bg-green-50 text-green-700 p-4 rounded-xl mt-7 text-center font-semibold">
              Current Status: {order.status}
            </div>

            <p className="text-xs text-gray-400 text-center mt-3">
              Demo tracking only. Order status is simulated.
            </p>

          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-9">

            <Link
              to="/"
              className="flex-1 text-center bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
            >
              Continue Shopping
            </Link>

            <Link
              to="/orders"
              className="flex-1 text-center border border-indigo-600 text-indigo-600 py-3 rounded-lg hover:bg-indigo-50"
            >
              My Orders
            </Link>

          </div>

        </div>

      </div>
    )
  }

  // Checkout Page
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-5">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Checkout
        </h1>

        <p className="text-gray-500 mb-10">
          Complete your details to place your order.
        </p>

        {cart.length === 0 ? (

          <div className="bg-white p-12 rounded-2xl text-center">

            <div className="text-6xl mb-5">🛒</div>

            <h2 className="text-2xl font-bold">
              Your Cart is Empty
            </h2>

            <Link
              to="/"
              className="inline-block mt-6 bg-indigo-600 text-white px-7 py-3 rounded-lg"
            >
              Shop Now
            </Link>

          </div>

        ) : (

          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >

            {/* Customer Details */}
            <div className="lg:col-span-2 bg-white p-7 rounded-2xl shadow-sm">

              <h2 className="text-2xl font-bold mb-7">
                Delivery Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Full Name
                  </label>

                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Email Address
                  </label>

                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Phone Number
                  </label>

                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    City
                  </label>

                  <input
                    required
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block mb-2 font-medium text-gray-700">
                    Full Address
                  </label>

                  <textarea
                    required
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House number, street, area..."
                    rows="3"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    PIN Code
                  </label>

                  <input
                    required
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="Enter PIN code"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
                  />
                </div>

              </div>

              {/* Payment Method */}
              <h2 className="text-2xl font-bold mt-10 mb-5">
                Payment Method
              </h2>

              <div className="space-y-4">

                <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:border-indigo-500">
                  <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={form.payment === 'Cash on Delivery'}
                    onChange={handleChange}
                  />

                  <span>💵 Cash on Delivery</span>
                </label>

                <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:border-indigo-500">
                  <input
                    type="radio"
                    name="payment"
                    value="Demo Online Payment"
                    checked={form.payment === 'Demo Online Payment'}
                    onChange={handleChange}
                  />

                  <span>💳 Online Payment (Demo Only)</span>
                </label>

              </div>

              <p className="text-xs text-gray-400 mt-4">
                This is a demonstration checkout. No actual payment will be collected.
              </p>

            </div>

            {/* Order Summary */}
            <div className="bg-white p-7 rounded-2xl shadow-sm h-fit">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="space-y-5">

                {cart.map((item) => (

                  <div key={item.id} className="flex gap-4 items-center">

                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-16 h-16 object-contain bg-gray-50 rounded-lg"
                    />

                    <div className="flex-1">
                      <p className="font-semibold text-sm">
                        {item.title}
                      </p>

                      <p className="text-gray-500 text-xs mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-sm">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>

                  </div>

                ))}

              </div>

              <div className="border-t mt-6 pt-5 space-y-4">

                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span>{totalItems}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>

                <div className="flex justify-between font-bold text-xl border-t pt-5">
                  <span>Total</span>
                  <span className="text-indigo-600">
                    ₹{totalPrice.toFixed(2)}
                  </span>
                </div>

              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-4 rounded-xl mt-7 font-semibold hover:bg-indigo-700 transition"
              >
                Place Order →
              </button>

              <Link
                to="/cart"
                className="block text-center text-indigo-600 mt-5 hover:underline"
              >
                Back to Cart
              </Link>

            </div>

          </form>

        )}

      </div>

    </div>
  )
}

export default Checkout
