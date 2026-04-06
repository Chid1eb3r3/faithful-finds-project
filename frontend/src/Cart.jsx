// Cart.jsx - FULLY UPDATED
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FaTrash, FaMinus, FaPlus, FaShoppingBag } from "react-icons/fa";
import "./Cart.css";

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);
  }, []);

  // 🆕 NOTIFY NAVBAR AFTER EVERY CHANGE
  const notifyNavbar = () => {
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Remove item
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    notifyNavbar(); // 🆕
  };

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    
    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    notifyNavbar(); // 🆕
  };

  // Clear entire cart
  const clearCart = () => {
    if (window.confirm('Clear all items from cart?')) {
      setCartItems([]);
      localStorage.removeItem('cart');
      notifyNavbar(); // 🆕
    }
  };

  // CHECKOUT FUNCTION
  const handleCheckout = () => {
    if (totalItems === 0) return;

    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity
      })),
      subtotal: totalPrice,
      shipping: 0,
      tax: (totalPrice * 0.08).toFixed(2),
      total: (totalPrice * 1.08).toFixed(2),
      status: 'Processing'
    };

    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    savedOrders.unshift(newOrder);
    localStorage.setItem('orders', JSON.stringify(savedOrders));

    // Clear cart & notify
    localStorage.removeItem('cart');
    setCartItems([]);
    notifyNavbar(); // 🆕

    navigate('/orders');
  };

  // Calculate totals
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <div className="cart-page-empty">
          <div className="cart-empty">
            <div className="empty-icon">
              <FaShoppingBag size={64} />
            </div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <p>Discover beautiful faith-inspired items!</p>
            <button 
              onClick={() => navigate('/shop')} 
              className="continue-shopping"
            >
              <FaShoppingBag /> Start Shopping
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <div className="cart-page">
        <div className="cart-header">
          <h1><FaShoppingBag /> Shopping Cart</h1>
          <div className="cart-summary">
            <span>{totalItems} items</span>
            <span>Total: <strong>${totalPrice.toFixed(2)}</strong></span>
          </div>
        </div>

        <div className="cart-grid">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="cart-item-image"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/80x80?text=No+Image";
                  }}
                />
                
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">${item.price.toFixed(2)} each</p>
                </div>

                <div className="quantity-controls">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="qty-btn"
                  >
                    <FaMinus />
                  </button>
                  <span className="qty">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="qty-btn"
                  >
                    <FaPlus />
                  </button>
                </div>

                <div className="item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button 
                  onClick={() => removeItem(item.id)}
                  className="remove-btn"
                  title="Remove item"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <button onClick={clearCart} className="clear-cart">
              Clear Cart
            </button>
            <div className="checkout-section">
              <div className="total">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="checkout-btn"
                disabled={totalItems === 0}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}