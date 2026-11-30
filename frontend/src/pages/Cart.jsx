
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  MapPin,
  CreditCard,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import api from "../services/api";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    subtotal,
    deliveryCharge,
    total,
    clearCart,
  } = useCart();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // Place Order Function
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!address.trim() || !phone.trim()) {
      alert("Please enter delivery address and phone number.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before placing your order.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      // Prepare order items
      const items = cartItems.map((item) => ({
        product: item._id,
        quantity: Number(item.quantity),
      }));
const foodItem = cartItems
  .map((item) => item.name)
  .join(", ");

const quantity = cartItems.reduce(
  (sum, item) => sum + Number(item.quantity),
  0
);

const totalPrice = Number(total);

const orderData = {
  foodItem,
  quantity,
  totalPrice,
  deliveryAddress: address,
  phone: phone,
};
     

      // API request
      const response = await api.post(
        // "/customer/orders",
        "/orders",
        orderData,
        {
          headers: {
            // Authorization: `Bearer ${token}`,
             Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert(
        response.data.message ||
        "Order placed successfully!"
      );

      // Clear cart only after successful order
      clearCart();

      // Navigate to orders page
      navigate("/orders");

    } catch (error) {
      console.error("ORDER ERROR:", error);
      console.error(
        "SERVER RESPONSE:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Order failed! Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="cart-page">
        <div className="cart-container">

          {/* Cart Heading */}

          <div className="cart-heading">
            <div>
              <span className="section-label">
                Your Selection
              </span>

              <h1>Shopping Cart</h1>

              <p>
                Review your delicious food items.
              </p>
            </div>

            <Link
              to="/menu"
              className="continue-shopping"
            >
              <ArrowLeft size={17} />
              Continue Shopping
            </Link>
          </div>

          {/* Empty Cart */}

          {cartItems.length === 0 ? (

            <div className="empty-cart">
              <ShoppingBag size={65} />

              <h2>Your cart is empty!</h2>

              <p>
                Add some delicious food to get started.
              </p>

              <Link
                to="/menu"
                className="checkout-btn"
              >
                Explore Menu
              </Link>
            </div>

          ) : (

            <div className="cart-layout">

              {/* Cart Items Section */}

              <div className="cart-items-section">

                <h2>
                  Cart Items ({cartItems.length})
                </h2>

                {cartItems.map((item) => (

                  <div
                    className="cart-item"
                    key={item._id}
                  >

                    <img
                      src={
                        item.image ||
                        item.imageUrl ||
                        "https://images.unsplash.com/photo-1546549032-9571cd6b27df"
                      }
                      alt={item.name || "Food"}
                    />

                    <div className="cart-item-info">

                      <h3>
                        {item.name || item.foodItem}
                      </h3>

                      <p>{item.category}</p>

                      <strong>
                        ₹{Number(item.price)}
                      </strong>

                      {/* Quantity Controls */}

                      <div className="quantity-control">

                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item._id)
                          }
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={15} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item._id)
                          }
                        >
                          <Plus size={15} />
                        </button>

                      </div>

                    </div>

                    {/* Item Total and Remove */}

                    <div className="cart-item-right">

                      <strong>
                        ₹
                        {(
                          Number(item.price) *
                          Number(item.quantity)
                        ).toFixed(2)}
                      </strong>

                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() =>
                          removeFromCart(item._id)
                        }
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </div>

                ))}

              </div>

              {/* Checkout Section */}

              <div className="checkout-section">

                <h2>Order Summary</h2>

                <div className="price-row">
                  <span>Subtotal</span>

                  <strong>
                    ₹{Number(subtotal).toFixed(2)}
                  </strong>
                </div>

                <div className="price-row">
                  <span>Delivery Charge</span>

                  <strong>
                    ₹{Number(deliveryCharge).toFixed(2)}
                  </strong>
                </div>

                <div className="price-row total-row">
                  <span>Total Price</span>

                  <strong>
                    ₹{Number(total).toFixed(2)}
                  </strong>
                </div>

                {/* Delivery Form */}

                <form onSubmit={handlePlaceOrder}>

                  <h3>
                    <MapPin size={19} />
                    Delivery Details
                  </h3>

                  <label>
                    Delivery Address
                  </label>

                  <textarea
                    placeholder="Enter your full delivery address"
                    value={address}
                    onChange={(e) =>
                      setAddress(e.target.value)
                    }
                    required
                    rows="3"
                  />

                  <label>
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    placeholder="Enter your 10-digit phone number"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    maxLength="10"
                    required
                  />

                  <button
                    type="submit"
                    className="checkout-btn"
                    disabled={loading}
                  >
                    <CreditCard size={19} />

                    {loading
                      ? "Placing Order..."
                      : "Place Order"}
                  </button>

                </form>

                <p className="secure-text">
                  🔒 Your order details are submitted securely.
                </p>

              </div>

            </div>

          )}

        </div>
      </div>
    </>
  );
}

export default Cart;


