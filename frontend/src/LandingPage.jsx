import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";
import "./LandingPage.css";

// carousel images
import slide1 from "./assets/carousel/carousel1.jpg";
import slide2 from "./assets/carousel/carousel2.jpg";
import slide3 from "./assets/carousel/carousel3.jpg";

const slides = [
  {
    title: "Faithful Finds",
    text: "Discover meaningful, faith-inspired artifacts",
    image: slide1,
  },
  {
    title: "Culture & Heritage",
    text: "Celebrating tradition, craftsmanship, and identity",
    image: slide2,
  },
  {
    title: "Inspiration for Life",
    text: "Gifts that speak to the heart and soul",
    image: slide3,
  },
];

const FEATURED_PRODUCT_IDS = [
  1,  
  2,
  3,
];

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  /* ---------- Carousel Auto Slide ---------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  /* ---------- Fetch Products ---------- */
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        
        // Filter to get only the 3 featured products
        const featured = data.filter(product => 
          FEATURED_PRODUCT_IDS.includes(product.id)
        );
        setFeaturedProducts(featured);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleProductClick = () => {
    navigate("/login");
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      handleProductClick();
    }
  };

  return (
    <div>
      {/* ================= HERO ================= */}
      <section
        className="hero"
        style={{
          backgroundImage: `url(${slides[currentSlide].image})`,
        }}
      >
        <h1>{slides[currentSlide].title}</h1>
        <p>{slides[currentSlide].text}</p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/login")}>Login</button>
          <button
            className="secondary"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="section products">
        <h2 className="section-title">Featured Products</h2>

        {loading && <p className="center-text">Loading products...</p>}
        {error && <p className="center-text error">{error}</p>}

        {!loading && !error && (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="product-card"
                onClick={handleProductClick}
                role="button"
                tabIndex={0}
                onKeyDown={handleKeyPress}
              >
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
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================= ABOUT ================= */}
      <section className="about">
        <h2>Why Faithful Finds?</h2>
        <p>
          Faithful Finds is more than a marketplace — it is a bridge between
          faith, culture, and purpose. We curate spiritually inspired and
          culturally rich products while empowering local artisans and
          community institutions.
        </p>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-container">
          <div className="social-links">
            <a href="#"><FaInstagram /> Instagram</a>
            <a href="#"><FaTwitter /> Twitter</a>
            <a href="#"><FaFacebookF /> Facebook</a>
          </div>

          <div className="contact-info">
            <a href="mailto:contact@faithfulfinds.com">
              <FaEnvelope /> contact@faithfulfinds.com
            </a>
            <a href="tel:+1234567890">
              <FaPhoneAlt /> +1 (234) 567-890
            </a>
          </div>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Faithful Finds. All rights reserved.
        </p>
      </footer>
    </div>
  );
}