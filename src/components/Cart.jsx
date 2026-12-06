
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Cart() {
    const navigate = useNavigate();

    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem('cart')) || [];
    });

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            navigate('/login', { replace: true });
        }
    }, [navigate]);

    // Update cart in state and localStorage
    const updateCart = (updatedCart) => {
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    // Increase quantity
    const increaseQuantity = (id) => {
        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        updateCart(updatedCart);
    };

    // Decrease quantity
    const decreaseQuantity = (id) => {
        const updatedCart = cart
            .map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
            .filter((item) => item.quantity > 0);

        updateCart(updatedCart);
    };

    // Remove product
    const removeItem = (id) => {
        const updatedCart = cart.filter((item) => item.id !== id);
        updateCart(updatedCart);
    };

    // Clear entire cart
    const clearCart = () => {
        updateCart([]);
    };

    // Cart calculations
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shipping = totalPrice > 0 ? 0 : 0;
    const finalTotal = totalPrice + shipping;

    if (!localStorage.getItem('token')) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="max-w-6xl mx-auto">

                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Shopping Cart
                        </h1>
                        <p className="text-gray-500 mt-1">
                            {totalItems} items in your cart
                        </p>
                    </div>

                    {cart.length > 0 && (
                        <button
                            onClick={clearCart}
                            className="text-red-600 hover:text-red-800 font-semibold"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                {cart.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow p-10 text-center">
                        <div className="text-6xl mb-4">🛒</div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            Your cart is empty
                        </h2>

                        <p className="text-gray-500 mt-2 mb-6">
                            Looks like you haven't added anything yet.
                        </p>

                        <Link
                            to="/"
                            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Cart Products */}
                        <div className="lg:col-span-2 space-y-4">

                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-xl shadow-sm p-5 flex flex-col sm:flex-row gap-5"
                                >
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="w-full sm:w-32 h-32 object-contain bg-gray-50 rounded-lg"
                                    />

                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-800">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-500 text-sm mt-1">
                                            {item.category}
                                        </p>

                                        <p className="text-indigo-600 font-bold mt-2">
                                            ₹{item.price.toFixed(2)}
                                        </p>

                                        <div className="flex flex-wrap items-center gap-4 mt-4">
                                            <div className="flex items-center border rounded-lg">
                                                <button
                                                    onClick={() => decreaseQuantity(item.id)}
                                                    className="px-3 py-1 hover:bg-gray-100"
                                                >
                                                    −
                                                </button>

                                                <span className="px-3 font-semibold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() => increaseQuantity(item.id)}
                                                    className="px-3 py-1 hover:bg-gray-100"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-red-500 hover:text-red-700 text-sm font-semibold"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    <div className="sm:text-right">
                                        <p className="text-sm text-gray-500">
                                            Subtotal
                                        </p>

                                        <p className="text-lg font-bold text-gray-800">
                                            ₹{(item.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            <Link
                                to="/"
                                className="inline-block text-indigo-600 font-semibold hover:underline"
                            >
                                ← Continue Shopping
                            </Link>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white rounded-xl shadow-sm p-6 h-fit">
                            <h2 className="text-xl font-bold text-gray-800 mb-6">
                                Order Summary
                            </h2>

                            <div className="space-y-4 text-gray-600">
                                <div className="flex justify-between">
                                    <span>Total Items</span>
                                    <span>{totalItems}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>₹{totalPrice.toFixed(2)}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="text-green-600">
                                        Free
                                    </span>
                                </div>

                                <hr />

                                <div className="flex justify-between text-lg font-bold text-gray-800">
                                    <span>Total</span>
                                    <span>₹{finalTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                            >
                                Proceed to Checkout →
                            </button>

                            <p className="text-xs text-gray-400 text-center mt-4">
                                Your order will be reviewed on the checkout page.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;
