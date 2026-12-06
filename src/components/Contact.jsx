
import React, { useState } from 'react'

function Contact() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [success, setSuccess] = useState(false)

  // Handle Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault()

    const oldMessages =
      JSON.parse(localStorage.getItem('contactMessages')) || []

    const newMessage = {
      ...form,
      id: Date.now(),
      date: new Date().toLocaleString()
    }

    localStorage.setItem(
      'contactMessages',
      JSON.stringify([newMessage, ...oldMessages])
    )

    setSuccess(true)

    setForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-16 px-6 text-center">

        <h1 className="text-4xl md:text-5xl font-bold">
          Contact Us
        </h1>

        <p className="text-indigo-100 mt-4 max-w-xl mx-auto">
          Have a question or need assistance?
          We'd love to hear from you.
        </p>

      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Contact Information */}
          <div className="lg:col-span-1">

            <h2 className="text-3xl font-bold text-gray-900">
              Get In Touch
            </h2>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Have questions about products, orders or our
              website? Send us a message using the contact form.
            </p>

            <div className="space-y-6 mt-10">

              <div className="flex items-start gap-4">

                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">
                  📧
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    Email Us
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    support@zenshop.example
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">
                  📞
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    Call Us
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    Demo contact information
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">
                  🕒
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    Working Hours
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    Monday - Saturday
                  </p>

                  <p className="text-gray-500 text-sm">
                    9:00 AM - 6:00 PM
                  </p>
                </div>

              </div>

            </div>

            <div className="bg-indigo-600 rounded-2xl p-7 text-white mt-10">

              <h3 className="text-xl font-bold">
                Need Help?
              </h3>

              <p className="text-indigo-100 text-sm mt-3">
                Our demo contact form is available to collect
                your questions and feedback.
              </p>

              <div className="text-4xl mt-5">
                💬
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">

            <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10">

              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Send Us a Message
              </h2>

              <p className="text-gray-500 mb-8">
                Fill out the form below.
              </p>

              {/* Success Message */}
              {success && (

                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mb-6">
                  <div className="font-bold">
                    ✓ Message Submitted Successfully!
                  </div>

                  <p className="text-sm mt-1">
                    Your message has been saved in this demo.
                  </p>
                </div>

              )}

              <form onSubmit={handleSubmit}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  {/* Name */}
                  <div>

                    <label className="block font-medium text-gray-700 mb-2">
                      Your Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                    />

                  </div>

                  {/* Email */}
                  <div>

                    <label className="block font-medium text-gray-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                    />

                  </div>

                  {/* Subject */}
                  <div className="md:col-span-2">

                    <label className="block font-medium text-gray-700 mb-2">
                      Subject
                    </label>

                    <input
                      type="text"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Enter message subject"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                    />

                  </div>

                  {/* Message */}
                  <div className="md:col-span-2">

                    <label className="block font-medium text-gray-700 mb-2">
                      Your Message
                    </label>

                    <textarea
                      name="message"
                      required
                      rows="6"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                    />

                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto bg-indigo-600 text-white px-10 py-3 rounded-xl mt-6 font-semibold hover:bg-indigo-700 transition"
                >
                  Send Message →
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Contact
