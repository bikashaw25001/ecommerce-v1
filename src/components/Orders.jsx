
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Orders() {
  const navigate = useNavigate()

  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem('orders')) || []
  )

  // Login Protection
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login', { replace: true })
    }
  }, [navigate])

  // Refresh Orders
  useEffect(() => {
    const updateOrders = () => {
      setOrders(
        JSON.parse(localStorage.getItem('orders')) || []
      )
    }

    window.addEventListener('ordersUpdated', updateOrders)
    window.addEventListener('storage', updateOrders)

    return () => {
      window.removeEventListener('ordersUpdated', updateOrders)
      window.removeEventListener('storage', updateOrders)
    }
  }, [])

  // Status Steps
  const statusSteps = [
    'Confirmed',
    'Processing',
    'Shipped',
    'Delivered'
  ]

  // Get Status Color
  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-blue-100 text-blue-700'
      case 'Processing':
        return 'bg-yellow-100 text-yellow-700'
      case 'Shipped':
        return 'bg-purple-100 text-purple-700'
      case 'Delivered':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  if (!localStorage.getItem('token')) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-5">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">

          <h1 className="text-4xl font-bold text-gray-900">
            My Orders
          </h1>

          <p className="text-gray-500 mt-2">
            Track and manage all your ZenShop orders.
          </p>

        </div>

        {/* Empty Orders */}
        {orders.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-sm p-16 text-center">

            <div className="text-7xl mb-5">
              📦
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              No Orders Yet!
            </h2>

            <p className="text-gray-500 mt-3">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/"
              className="inline-block mt-7 bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="space-y-7">

            {orders.map((order) => {

              const currentIndex = statusSteps.indexOf(order.status)

              return (

                <div
                  key={order.id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden"
                >

                  {/* Order Header */}
                  <div className="bg-gray-100 px-6 py-5 flex flex-col md:flex-row justify-between gap-4">

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex-1">

                      <div>
                        <p className="text-xs text-gray-500 uppercase">
                          Order ID
                        </p>
                        <p className="font-bold text-gray-800 mt-1 text-sm">
                          {order.id}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 uppercase">
                          Order Date
                        </p>
                        <p className="font-semibold text-gray-800 mt-1 text-sm">
                          {order.date}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 uppercase">
                          Total Amount
                        </p>
                        <p className="font-bold text-indigo-600 mt-1">
                          ₹{Number(order.total).toFixed(2)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 uppercase">
                          Payment
                        </p>
                        <p className="font-semibold text-gray-800 mt-1 text-sm">
                          {order.customer?.payment || 'Not specified'}
                        </p>
                      </div>

                    </div>

                    <div className="flex items-start">

                      <span className={`px-4 py-2 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                        {order.status || 'Confirmed'}
                      </span>

                    </div>

                  </div>

                  {/* Order Products */}
                  <div className="p-6">

                    <h3 className="font-bold text-lg text-gray-800 mb-5">
                      Ordered Products
                    </h3>

                    <div className="space-y-5">

                      {order.products?.map((item) => (

                        <div
                          key={item.id}
                          className="flex items-center gap-4"
                        >

                          <div className="w-20 h-20 bg-gray-50 rounded-xl p-2 shrink-0">

                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="w-full h-full object-contain"
                            />

                          </div>

                          <div className="flex-1">

                            <h4 className="font-semibold text-gray-800">
                              {item.title}
                            </h4>

                            <p className="text-sm text-gray-500 mt-1">
                              Quantity: {item.quantity}
                            </p>

                          </div>

                          <p className="font-bold text-gray-800">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </p>

                        </div>

                      ))}

                    </div>

                    {/* Order Tracking */}
                    <div className="border-t mt-7 pt-7">

                      <div className="flex flex-col sm:flex-row justify-between gap-3 mb-7">

                        <h3 className="font-bold text-lg text-gray-800">
                          Order Tracking
                        </h3>

                        <p className="text-sm text-gray-500">
                          Estimated Delivery: {order.estimatedDelivery || 'Not available'}
                        </p>

                      </div>

                      {/* Progress Bar */}
                      <div className="grid grid-cols-4 gap-2">

                        {statusSteps.map((step, index) => {

                          const completed = index <= currentIndex

                          return (

                            <div
                              key={step}
                              className="text-center"
                            >

                              <div className={`w-9 h-9 mx-auto rounded-full flex items-center justify-center font-bold ${
                                completed
                                  ? 'bg-green-500 text-white'
                                  : 'bg-gray-200 text-gray-500'
                              }`}>
                                {completed ? '✓' : index + 1}
                              </div>

                              <p className={`text-xs sm:text-sm mt-3 font-semibold ${
                                completed
                                  ? 'text-green-600'
                                  : 'text-gray-400'
                              }`}>
                                {step}
                              </p>

                            </div>

                          )

                        })}

                      </div>

                      {/* Progress Line */}
                      <div className="h-2 bg-gray-100 rounded-full mt-5 overflow-hidden">

                        <div
                          className="h-full bg-green-500 rounded-full transition-all duration-500"
                          style={{
                            width: `${currentIndex < 0 ? 0 : (currentIndex / 3) * 100}%`
                          }}
                        />

                      </div>

                      <div className="bg-indigo-50 rounded-xl p-4 mt-6">

                        <p className="text-indigo-700 font-semibold">
                          Current Status: {order.status || 'Confirmed'}
                        </p>

                        <p className="text-indigo-500 text-xs mt-1">
                          This is a simulated order tracking system for ZenShop.
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              )

            })}

          </div>

        )}

        {/* Back to Shopping */}
        <div className="text-center mt-10">

          <Link
            to="/"
            className="inline-block text-indigo-600 font-semibold hover:underline"
          >
            ← Continue Shopping
          </Link>

        </div>

      </div>

    </div>
  )
}

export default Orders
