
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

function Shop() {
    const [products, setProducts] = useState([])
    const [search, setSearch] = useState('')
    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')
    const [sortPrice, setSortPrice] = useState('default')
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()

    // Check login and fetch products
    useEffect(() => {
        if (!localStorage.getItem('token')) {
            navigate('/login')
            return
        }

        const getProducts = async () => {
            try {
                const res = await axios.get(
                    'https://dummyjson.com/products?limit=0'
                )
                setProducts(res.data.products)
            } catch (error) {
                console.log('Error fetching products:', error)
            } finally {
                setLoading(false)
            }
        }

        getProducts()
    }, [navigate])

    // Add product to cart
    const addToCart = (product) => {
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
            cart.push({ ...product, quantity: 1 })
        }

        localStorage.setItem('cart', JSON.stringify(cart))
        window.dispatchEvent(new Event('cartUpdated'))

        alert('Product added to cart!')
    }

    // Filter products
    let filteredProducts = products.filter(product => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesMin =
            minPrice === '' || product.price >= Number(minPrice)

        const matchesMax =
            maxPrice === '' || product.price <= Number(maxPrice)

        return matchesSearch && matchesMin && matchesMax
    })

    // Sort products by price
    if (sortPrice === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price)
    } else if (sortPrice === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price)
    }

    const clearFilters = () => {
        setSearch('')
        setMinPrice('')
        setMaxPrice('')
        setSortPrice('default')
    }

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <h2 className="text-xl font-semibold text-indigo-600">
                    Loading Products...
                </h2>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">

            {/* Heading */}
            <div className="max-w-7xl mx-auto mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                    Shop All Products
                </h1>
                <p className="text-gray-500 mt-2">
                    Discover amazing products at great prices.
                </p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Filters */}
                <aside className="bg-white p-5 rounded-xl shadow-sm h-fit">

                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-xl font-bold text-gray-800">
                            Filters
                        </h2>

                        <button
                            onClick={clearFilters}
                            className="text-sm text-indigo-600 hover:underline"
                        >
                            Clear All
                        </button>
                    </div>

                    {/* Search */}
                    <div className="mb-6">
                        <label className="block font-semibold text-gray-700 mb-2">
                            Search Product
                        </label>

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Minimum Price */}
                    <div className="mb-4">
                        <label className="block font-semibold text-gray-700 mb-2">
                            Minimum Price ($)
                        </label>

                        <input
                            type="number"
                            min="0"
                            placeholder="Min price"
                            value={minPrice}
                            onChange={e => setMinPrice(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Maximum Price */}
                    <div className="mb-6">
                        <label className="block font-semibold text-gray-700 mb-2">
                            Maximum Price ($)
                        </label>

                        <input
                            type="number"
                            min="0"
                            placeholder="Max price"
                            value={maxPrice}
                            onChange={e => setMaxPrice(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Sorting */}
                    <div>
                        <label className="block font-semibold text-gray-700 mb-2">
                            Sort By Price
                        </label>

                        <select
                            value={sortPrice}
                            onChange={e => setSortPrice(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="default">Default</option>
                            <option value="low">Low to High</option>
                            <option value="high">High to Low</option>
                        </select>
                    </div>

                </aside>

                {/* Products */}
                <div className="md:col-span-3">

                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-lg font-semibold text-gray-700">
                            All Products
                        </h2>

                        <span className="text-sm text-gray-500">
                            {filteredProducts.length} products found
                        </span>
                    </div>

                    {filteredProducts.length === 0 ? (
                        <div className="bg-white rounded-xl p-10 text-center">
                            <h3 className="text-xl font-semibold text-gray-700">
                                No Products Found
                            </h3>
                            <p className="text-gray-500 mt-2">
                                Try changing your filters.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {filteredProducts.map(product => (
                                <div
                                    key={product.id}
                                    className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden"
                                >

                                    <Link to={`/product/${product.id}`}>
                                        <div className="h-52 bg-gray-100 flex items-center justify-center p-4">
                                            <img
                                                src={product.thumbnail}
                                                alt={product.title}
                                                className="h-full w-full object-contain"
                                            />
                                        </div>
                                    </Link>

                                    <div className="p-4">

                                        <p className="text-xs text-indigo-600 uppercase font-semibold mb-2">
                                            {product.category}
                                        </p>

                                        <Link to={`/product/${product.id}`}>
                                            <h3 className="font-semibold text-gray-800 hover:text-indigo-600 line-clamp-1">
                                                {product.title}
                                            </h3>
                                        </Link>

                                        <div className="flex justify-between items-center mt-3">
                                            <span className="text-xl font-bold text-indigo-600">
                                                ${product.price}
                                            </span>

                                            <span className="text-sm text-yellow-600">
                                                ★ {product.rating}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => addToCart(product)}
                                            className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                                        >
                                            Add to Cart
                                        </button>

                                    </div>
                                </div>
                            ))}

                        </div>
                    )}

                </div>
            </div>
        </div>
    )
}

export default Shop
