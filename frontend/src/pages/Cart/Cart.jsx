import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  clearCartAPI,
  fetchCart,
  removeFromCartAPI,
  updateCartQuantity,
} from "../../redux/cartAction";

const Cart = () => {
  const dispatch = useDispatch();
  const { items: reduxItems, loading } = useSelector((state) => state.cart);
  const [items, setItems] = useState([]);

  const TAX_RATE = 0.18;

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  useEffect(() => {
    setItems(reduxItems);
  }, [reduxItems]);

  const handleQuantityChange = (productId, newQty) => {
    if (newQty < 1) return;
    const updatedItems = items.map((item) =>
      item.productId === productId
        ? { ...item, quantity: Math.min(newQty, item.stock) }
        : item
    );
    setItems(updatedItems);
    dispatch(updateCartQuantity(productId, newQty));
  };

  const handleRemove = (productId) => {
    const updatedItems = items.filter((item) => item.productId !== productId);
    setItems(updatedItems);
    dispatch(removeFromCartAPI(productId));
  };

  const handleClearCart = () => {
    setItems([]);
    dispatch(clearCartAPI());
  };

  const subtotal = items.reduce(
    (acc, item) => acc + (item.finalPrice || item.unitPrice) * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const grandTotal = subtotal + tax;

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="min-h-screen bg-gray-50 py-24 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-2">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">
          Add products to your cart to get started.
        </p>
        <Link
          to="/products"
          className="bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700 transition-colors duration-200"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-24 py-10 px-4 lg:px-20">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Your Shopping Cart</h1>
        <button
          onClick={handleClearCart}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div
              key={item.productId}
              className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-center space-x-6">
                <img
                  src={item.media?.[0] || item.image || "fallback_image_url"}
                  alt={item.productName}
                  className="w-28 h-28 object-cover rounded-lg shadow-sm"
                />
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {item.productName}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Unit Price: ₹ {(item.unitPrice || 0).toFixed(2)}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Discount Price: ₹ {(item.discountPrice || 0).toFixed(2)}
                  </p>
                  {/* <p className="text-orange-600 font-bold text-lg mt-1">
                    Final Price: ₹ {(item?.finalPrice || item.unitPrice).toFixed(2)}
                  </p> */}
                  {!item.isAvailable && (
                    <p className="text-red-600 text-sm mt-1">Out of Stock</p>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() =>
                    handleQuantityChange(item.productId, item.quantity - 1)
                  }
                  className="px-3 py-2 bg-gray-200 rounded-md hover:bg-gray-300 text-lg font-semibold transition"
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-2 bg-gray-100 rounded-md font-medium text-lg">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    handleQuantityChange(item.productId, item.quantity + 1)
                  }
                  className="px-3 py-2 bg-gray-200 rounded-md hover:bg-gray-300 text-lg font-semibold transition"
                  disabled={item.quantity >= item.stock || !item.isAvailable}
                >
                  +
                </button>
                <button
                  onClick={() => handleRemove(item.productId)}
                  className="ml-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-300"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1 sticky top-20">
          <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Order Summary
            </h2>

            <div className="space-y-3">
              {/* List all items with quantity & totalPrice */}
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between">
                  <span className="text-gray-600">
                    {item.productName} x {item.quantity}
                  </span>
                  <span className="text-gray-800 font-semibold">
                    ₹ {((item.finalPrice || item.unitPrice) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <hr />

              {/* Subtotal */}
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-800 font-semibold">₹ {subtotal.toFixed(2)}</span>
              </div>

              {/* Tax */}
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (18%)</span>
                <span className="text-gray-800 font-semibold">₹ {tax.toFixed(2)}</span>
              </div>

              <hr />

              {/* Grand Total */}
              <div className="flex justify-between font-bold text-xl">
                <span>Total</span>
                <span className="text-orange-600">₹ {grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="block w-full bg-orange-600 text-white py-3 rounded-lg text-center font-semibold hover:bg-orange-700 transition duration-300"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/products"
              className="block w-full bg-gray-200 text-gray-800 py-3 rounded-lg text-center font-medium hover:bg-gray-300 transition duration-300"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
