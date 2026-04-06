import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { FiLogOut, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";

export default function Navbar({ username }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0); // 🆕 CART BADGE

  // 🆕 LIVE CART COUNT
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartItemCount(totalItems);
    };

    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  // Detect window width
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      {/* 🆕 RED BADGE STYLES */}
      <style jsx>{`
        .navbar-cart-badge {
          position: absolute;
          top: -10px;
          right: -10px;
          background: #e74c3c;
          color: white;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(231, 76, 60, 0.5);
          animation: navbarBadgeBounce 0.6s ease;
        }

        @keyframes navbarBadgeBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }

        @media (max-width: 768px) {
          .navbar-cart-badge {
            top: -4px;
            right: -4px;
            width: 20px;
            height: 20px;
            font-size: 0.7rem;
          }
        }
      `}</style>

      <nav style={styles.navbar}>
        {/* BRAND */}
        <div style={styles.brand}>Faithful-Finds</div>

        {/* HAMBURGER ONLY ON MOBILE */}
        {isMobile && (
          <div style={styles.mobileToggle} onClick={() => setOpen(!open)}>
            {open ? <FiX size={28} /> : <FiMenu size={28} />}
          </div>
        )}

        {/* LINKS */}
        <div
          style={{
            ...styles.links,
            ...(isMobile && open ? styles.mobileLinks : {}),
            ...(isMobile && !open ? { display: "none" } : {}),
          }}
        >
          <NavItem to="/shop" label="Shop" location={location} />
          <NavItem to="/orders" label="Orders" location={location} />
          <NavItem to="/about" label="About" location={location} />

          {/* 🆕 CART WITH RED BADGE */}
          <Link to="/cart" style={styles.cartIconLink}>
            <FiShoppingCart size={20} />
            {cartItemCount > 0 && (
              <span className="navbar-cart-badge">
                {cartItemCount > 99 ? '99+' : cartItemCount}
              </span>
            )}
          </Link>

          <Link to="/profile" style={styles.icon}>
            <FaUser size={20} />
          </Link>

          <button onClick={logout} style={styles.iconBtn}>
            <FiLogOut size={20} />
          </button>
        </div>
      </nav>
    </>
  );
}

function NavItem({ to, label, location }) {
  const active = location.pathname.startsWith(to);

  return (
    <Link
      to={to}
      style={{
        ...styles.link,
        borderBottom: active ? "2px solid #fbc531" : "2px solid transparent",
      }}
    >
      {label}
    </Link>
  );
}

const styles = {
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: "80px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 60px",
    background: "#1e1e2f",   
    color: "#fbc531",        
    boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
    zIndex: 1000,
  },
  brand: {
    fontWeight: 700,
    fontSize: "1.4rem",
    letterSpacing: "2px",
    color: "#fbc531",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "35px",
  },
  link: {
    textDecoration: "none",
    color: "#fbc531",
    fontWeight: 600,
    position: "relative",
    paddingBottom: "6px",
    transition: "color 0.3s ease",
  },
  // 🆕 CART ICON STYLES
  cartIconLink: {
    position: "relative",
    color: "#fbc531",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    textDecoration: "none",
    transition: "color 0.3s ease",
  },
  icon: {
    color: "#fbc531",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    transition: "transform 0.2s ease, color 0.2s ease",
  },
  iconBtn: {
    background: "none",
    border: "none",
    color: "#fbc531",
    cursor: "pointer",
    transition: "transform 0.2s ease, color 0.2s ease",
  },
  mobileToggle: {
    display: "flex",
    cursor: "pointer",
  },
  mobileLinks: {
    position: "absolute",
    top: "80px",
    right: 0,
    background: "#1e1e2f",
    flexDirection: "column",
    padding: "20px",
    width: "200px",
    gap: "20px",
    borderRadius: "0 0 10px 10px",
    display: "flex",
  },
};