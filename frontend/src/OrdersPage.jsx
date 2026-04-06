// OrdersPage.jsx - FULLY CSS CLASSES
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./OrdersPage.css";

export default function OrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const username = localStorage.getItem("username") || "User";

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    setOrders(savedOrders);
    setLoading(false);
  }, []);

  const goToCart = () => {
    navigate('/cart');
  };

  const cancelOrder = (orderIndex) => {
    if (window.confirm('Cancel this order?')) {
      const updatedOrders = orders.map((order, index) =>
        index === orderIndex 
          ? { ...order, status: 'Cancelled' }
          : order
      );
      setOrders(updatedOrders);
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
    }
  };

  const removeOrder = (orderIndex) => {
    if (window.confirm('Remove this cancelled order from history?')) {
      const updatedOrders = orders.filter((_, index) => index !== orderIndex);
      setOrders(updatedOrders);
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
    }
  };

  if (loading) {
    return (
      <>
        <Navbar username={username} />
        <main className="orders-page-main">
          <section className="orders-page-section">
            <h1 className="orders-page-title">Loading Orders...</h1>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar username={username} />

      <main className="orders-page-main">
        <section className="orders-page-section">
          <div className="orders-page-header">
            <h1 className="orders-page-title">Your Orders</h1>
            <button onClick={goToCart} className="orders-page-back-btn">
              ← Back to Cart
            </button>
          </div>

          {orders.length === 0 ? (
            <div className="orders-page-empty-state">
              <h3 className="orders-page-empty-title">No Orders Yet</h3>
              <p className="orders-page-empty-text">
                Your purchases will appear here once you complete checkout.
              </p>
              <button onClick={() => navigate('/shop')} className="orders-page-empty-btn">
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="orders-page-orders-list">
              {orders.map((order, index) => (
                <div key={index} className="orders-page-order-card">
                  <div className="orders-page-order-header">
                    <span className="orders-page-order-id">Order #{order.id}</span>
                    <span className="orders-page-order-date">{order.date}</span>
                  </div>
                  <div className="orders-page-order-items">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="orders-page-order-item">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="orders-page-order-item-image"
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/60x60?text=No+Image";
                          }}
                        />
                        <div className="orders-page-order-item-details">
                          <h4 className="orders-page-order-item-name">{item.name}</h4>
                          <p className="orders-page-order-item-price">
                            ${item.price.toFixed(2)} x {item.quantity}
                          </p>
                        </div>
                        <div className="orders-page-order-item-total">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="orders-page-order-footer">
                    <span>Total: <strong>${Number(order.total).toFixed(2)}</strong></span>
                    <div className="orders-page-order-buttons">
                      {order.status === 'Processing' && (
                        <>
                          <button 
                            onClick={() => cancelOrder(index)}
                            className="orders-page-cancel-btn"
                          >
                            Cancel Order
                          </button>
                          <span className="orders-page-processing-status">Processing...</span>
                        </>
                      )}
                      {order.status === 'Cancelled' && (
                        <div className="orders-page-cancelled-buttons">
                          <button 
                            onClick={() => removeOrder(index)}
                            className="orders-page-remove-btn"
                          >
                            Remove
                          </button>
                          <span className="orders-page-cancelled-status">Cancelled</span>
                        </div>
                      )}
                      {order.status === 'Delivered' && (
                        <span className="orders-page-delivered-status">Delivered</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}