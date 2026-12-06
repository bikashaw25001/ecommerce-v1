
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

function Categories() {

    const [categories, setCategories] = useState([])
    const [products, setProducts] = useState([])
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    // Fetch all categories
    const getCategories = async () => {
        try {
            const res = await axios.get(
                'https://dummyjson.com/products/category-list'
            )
            setCategories(res.data)
        } catch (error) {
            console.log('Category Error:', error)
        }
    }

    // Fetch products based on category
    const getProducts = async (category) => {

        setLoading(true)

        try {
            let url

            if (category === 'all') {
                url = 'https://dummyjson.com/products?limit=0'
            } else {
                url = `https://dummyjson.com/products/category/${category}`
            }

            const res = await axios.get(url)
            setProducts(res.data.products)

        } catch (error) {
            console.log('Products Error:', error)
            setProducts([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getCategories()
        getProducts('all')
    }, [])

    // Handle category selection
    const handleCategory = (category) => {
        setSelectedCategory(category)
        getProducts(category)
    }

    // Add to cart
    const handleAddToCart = (product) => {

        let cart = JSON.parse(localStorage.getItem('cart')) || []

        const existingProduct = cart.find(
            item => item.id === product.id
        )

        if (existingProduct) {
            cart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        } else {
            cart.push({
                ...product,
                quantity: 1
            })
        }

        localStorage.setItem('cart', JSON.stringify(cart))

        window.dispatchEvent(new Event('cartUpdated'))

        alert('Product added to cart!')
    }

    // Login protection
    useEffect(() => {
        if (!localStorage.getItem('token')) {
            navigate('/login')
        }
    }, [navigate])

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-8 md:px-10">

            <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Shop By Categories
            </h1>

            <p className="text-gray-500 mb-6">
                Explore products from different categories.
            </p>

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">

                <button
                    onClick={() => handleCategory('all')}
                    className={`px-5 py-2 rounded-full capitalize transition ${
                        selectedCategory === 'all'
                            ? 'bg-black text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-200'
                    }`}
                >
                    All Products
                </button>

                {categories.map((category, index) => (

                    <button
                        key={index}
                        onClick={() => handleCategory(category)}
                        className={`px-5 py-2 rounded-full capitalize transition ${
                            selectedCategory === category
                                ? 'bg-black text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        {category.replaceAll('-', ' ')}
                    </button>

                ))}

            </div>

            {/* Product Count */}
            <div className="mb-5">
                <h2 className="text-xl font-semibold capitalize">
                    {selectedCategory === 'all'
                        ? 'All Products'
                        : selectedCategory.replaceAll('-', ' ')
                    }
                </h2>

                <p className="text-sm text-gray-500">
                    {products.length} products found
                </p>
            </div>

            {/* Loading */}
            {loading && (
                <div className="text-center py-10 text-lg">
                    Loading products...
                </div>
            )}

            {/* Products */}
            {!loading && (

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {products.map(product => (

                        <div
                            key={product.id}
                            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden"
                        >

                            <Link to={`/product/${product.id}`}>
                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="w-full h-52 object-contain p-4"
                                />

                                <div className="px-4">
                                    <h3 className="font-semibold text-gray-800 line-clamp-1">
                                        {product.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 capitalize mt-1">
                                        {product.category.replaceAll('-', ' ')}
                                    </p>

                                    <div className="flex justify-between items-center mt-3 mb-4">
                                        <span className="text-lg font-bold">
                                            ${product.price}
                                        </span>

                                        <span className="text-yellow-500">
                                            ★ {product.rating}
                                        </span>
                                    </div>
                                </div>
                            </Link>

                            <div className="px-4 pb-4">
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
                                >
                                    Add to Cart
                                </button>
                            </div>

                        </div>

                    ))}

                </div>

            )}

            {/* No Products */}
            {!loading && products.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                    No products found in this category.
                </div>
            )}

        </div>
    )
}

export default Categories
