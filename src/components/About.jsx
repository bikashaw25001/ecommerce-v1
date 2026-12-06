
import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="bg-white min-h-screen">

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-20 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <span className="bg-indigo-500 px-5 py-2 rounded-full text-sm">
            About ZenShop
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-7">
            Shopping Made Simple.
            <br />
            Life Made Better.
          </h1>

          <p className="text-indigo-100 max-w-2xl mx-auto mt-6 text-lg">
            Welcome to ZenShop, your destination for discovering
            quality products, amazing deals and a better shopping
            experience.
          </p>

          <Link
            to="/"
            className="inline-block mt-8 bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Explore Products →
          </Link>

        </div>

      </section>

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="bg-indigo-50 rounded-3xl p-12 text-center">

            <div className="text-9xl">🛍️</div>

            <h2 className="text-3xl font-extrabold text-indigo-600 mt-5">
              ZenShop.
            </h2>

            <p className="text-gray-500 mt-3">
              Your Everyday Shopping Partner
            </p>

          </div>

          <div>

            <p className="text-indigo-600 font-semibold uppercase tracking-widest">
              Who We Are
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Making Online Shopping Better
            </h2>

            <p className="text-gray-600 leading-relaxed mt-6">
              ZenShop is a modern ecommerce website designed
              to make online shopping simple, convenient and
              enjoyable.
            </p>

            <p className="text-gray-600 leading-relaxed mt-4">
              From electronics to fashion and everyday
              essentials, our platform brings different
              categories of products together in one place.
            </p>

            <p className="text-gray-600 leading-relaxed mt-4">
              Our goal is to provide a clean shopping
              experience where customers can explore products,
              manage their carts and simulate their orders easily.
            </p>

          </div>

        </div>

      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="text-3xl md:text-4xl font-bold">
              Our Mission & Vision
            </h2>

            <p className="text-gray-500 mt-3">
              Building a better digital shopping experience.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-sm">

              <div className="text-5xl mb-5">🎯</div>

              <h3 className="text-2xl font-bold text-gray-900">
                Our Mission
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                To make product discovery and online shopping
                simple, accessible and enjoyable through an
                easy-to-use digital platform.
              </p>

            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">

              <div className="text-5xl mb-5">🚀</div>

              <h3 className="text-2xl font-bold text-gray-900">
                Our Vision
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                To create a convenient shopping destination
                where technology and simplicity come together
                to improve everyday shopping.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose ZenShop?
          </h2>

          <p className="text-gray-500 mt-3">
            Everything you need for a smooth shopping experience.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {[
            {
              icon: '🛍️',
              title: 'Easy Shopping',
              desc: 'Browse different products in one convenient place.'
            },
            {
              icon: '🔍',
              title: 'Easy Discovery',
              desc: 'Find products using search and category filters.'
            },
            {
              icon: '🛒',
              title: 'Smart Cart',
              desc: 'Add, remove and manage your shopping cart.'
            },
            {
              icon: '📦',
              title: 'Order Tracking',
              desc: 'View your demo orders and simulated delivery status.'
            }
          ].map((item, index) => (

            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-7 text-center hover:shadow-lg transition"
            >

              <div className="text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-16 px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Start Shopping?
        </h2>

        <p className="text-gray-400 mt-4">
          Discover something amazing at ZenShop.
        </p>

        <Link
          to="/"
          className="inline-block mt-7 bg-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition"
        >
          Shop Now →
        </Link>

      </section>

    </div>
  )
}

export default About
