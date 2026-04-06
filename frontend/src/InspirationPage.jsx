// InspirationPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./CategoryPage.css";
import { handleNavigate } from "./Const";

export default function InspirationPage() {
  const [currentCategory, setCurrentCategory] = useState("inspiration");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch products
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Client-side category filter
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes("inspiration") ||
    product.description.toLowerCase().includes("inspiration") ||
    product.name.toLowerCase().includes("art") ||
    product.name.toLowerCase().includes("purpose") ||
    product.name.toLowerCase().includes("daily") ||
    product.name.toLowerCase().includes("pouch") ||
    product.name.toLowerCase().includes("motivation") ||
    product.name.toLowerCase().includes("dream") ||
    product.name.toLowerCase().includes("success") ||
    product.name.toLowerCase().includes("affirmation") ||
    product.name.toLowerCase().includes("vision") ||
    product.name.toLowerCase().includes("growth") ||
    product.description.toLowerCase().includes("inspiration")
  );

  // 🔹🔹🔹 SMART NAVIGATION BUTTONS 🔹🔹🔹
  const renderNavButtons = (currentCategory) => {
    if (currentCategory === "home") {
      return (
        <div className="category-nav">
          <button 
            onClick={() => handleNavigate("faith")}
            className="nav-btn"
          >
            Faithful Artifacts
          </button>
          <button 
            onClick={() => handleNavigate("culture")}
            className="nav-btn"
          >
            Cultural Collection
          </button>
          <button 
            onClick={() => handleNavigate("inspiration")}
            className="nav-btn active"
          >
            Inspirational Work
          </button>
        </div>
      );
    }

    // Create array with Home button in active position
    const buttons = [];
    
    if (currentCategory === "faith") {
      buttons.push(
        <button 
          key="home"
          onClick={() => handleNavigate("home")}
          className="home-btn"
        >
          Home
        </button>,
        <button 
          key="culture"
          onClick={() => handleNavigate("culture")}
          className="nav-btn"
        >
          Cultural Collection
        </button>,
        <button 
          key="inspiration"
          onClick={() => handleNavigate("inspiration")}
          className="nav-btn"
        >
          Inspirational Work
        </button>
      );
    } else if (currentCategory === "culture") {
      buttons.push(
        <button 
          key="faith"
          onClick={() => handleNavigate("faith")}
          className="nav-btn"
        >
          Faithful Artifacts
        </button>,
        <button 
          key="home"
          onClick={() => handleNavigate("home")}
          className="home-btn"
        >
          Home
        </button>,
        <button 
          key="inspiration"
          onClick={() => handleNavigate("inspiration")}
          className="nav-btn"
        >
          Inspirational Work
        </button>
      );
    } else if (currentCategory === "inspiration") {
      buttons.push(
        <button 
          key="faith"
          onClick={() => handleNavigate("faith")}
          className="nav-btn"
        >
          Faithful Artifacts
        </button>,
        <button 
          key="culture"
          onClick={() => handleNavigate("culture")}
          className="nav-btn"
        >
          Cultural Collection
        </button>,
        <button 
          key="home"
          onClick={() => handleNavigate("home")}
          className="home-btn"
        >
          Home
        </button>
      );
    }

    return (
      <div className="category-nav">
        {buttons}
      </div>
    );
  };
  // 🔹🔹🔹 END SMART NAVIGATION BUTTONS 🔹🔹🔹

  // 🔹🔹🔹 WORKING ADD TO CART PRODUCT CARD 🔹🔹🔹
  const ProductCard = ({ product }) => {

    const handleAddToCart = (e) => {
      e.stopPropagation();
      
      // Create cart item
      const cartItem = {
        id: product.id,
        name: product.name,
        price: parseFloat(product.price) || 0,
        image: product.image?.startsWith('http') 
          ? product.image 
          : `http://127.0.0.1:8000${product.image || ""}`,
        quantity: 1
      };

      // Get existing cart
      const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
      
      // Check if item exists
      const existingItemIndex = existingCart.findIndex(item => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        // Increase quantity
        existingCart[existingItemIndex].quantity += 1;
      } else {
        // Add new item
        existingCart.push(cartItem);
      }
      
      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(existingCart));
      
      // Visual feedback
      const button = e.target;
      const originalText = button.textContent;
      button.textContent = 'Added! ✓';
      button.style.background = '#28a745';
      button.style.color = 'white';
      
      // Reset button after 1.2s
      setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
        button.style.color = '';
      }, 1200);
      
      console.log('🛒 Cart updated:', existingCart);
    };

    return (
      <div className="card">
        <img 
          src={
            product.image?.startsWith('http') 
              ? product.image 
              : `http://127.0.0.1:8000${product.image || ""}`
          } 
          alt={product.name}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x380?text=No+Image";
          }}
        />

        <div className="card-overlay">
          <h3>{product.name}</h3>
          <p>{product.description}</p>

          <div className="price-row">
            <p className="price">${product.price || "0.00"}</p>

            <span className={`custom-badge ${product.customizable ? "yes" : "no"}`}>
              {product.customizable ? "✔" : "✖"}
            </span>
          </div>

          <div className="card-buttons">
            <button 
              onClick={handleAddToCart} 
              className="buy-button"
            >
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    );
  };
  // 🔹🔹🔹 END PRODUCT CARD 🔹🔹🔹

  return (
    <>
      <Navbar />

      <div className="page-layout">
        {/* 🔹 NAV */}
        <div className="nav-wrapper">
          {renderNavButtons(currentCategory)}
        </div>

        {/* 🔹 CONTENT */}
        <div className="content-wrapper">
          <div className="category-page">
            <h2>Inspirational Work</h2>

            <div className="home-cards">
              {loading && (
                <p className="center-text">Loading Inspirational Work...</p>
              )}

              {error && (
                <p className="center-text error">{error}</p>
              )}

              {!loading && !error && filteredProducts.length === 0 && (
                <p className="center-text">
                  No inspirational products found. Check backend data.
                </p>
              )}

              {!loading && !error &&
                filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}