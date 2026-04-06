// HomePage.jsx
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./HomePage.css";

import faithImg from "./assets/products/cross.jpg";
import cultureImg from "./assets/products/beads.jpg";
import inspirationImg from "./assets/products/art.jpg";

export default function HomePage() {
  const username = localStorage.getItem("username") || "User";
  const navigate = (link)=>{window.location.href = link};

  // Navigate
  const goToCategory = (category) => {
    if (category === "home") {
      navigate("/");
    } else {
      navigate(`/${category}`);
    }
  };

  // Categories data
  const categories = [
    {
      id: "faith",
      title: "Faithful Artifacts",
      description: "Express your belief boldly.",
      image: faithImg,
    },
    {
      id: "culture",
      title: "Cultural Collection",
      description: "Inspired by heritage.",
      image: cultureImg,
    },
    {
      id: "inspiration",
      title: "Inspirational Work",
      description: "Daily reminders of purpose.",
      image: inspirationImg,
    },
  ];

  // 🔹 NAVIGATION BUTTONS (Homepage version)
  const renderNavButtons = () => {
    return (
      <div className="category-nav">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => goToCategory(cat.id)}
            className="nav-btn"
          >
            {cat.title}
          </button>
        ))}
      </div>
    );
  };

  // 🔹 PRODUCT CARDS (kept separate like your structure)
  const renderCards = () => {
    return (
      <div className="home-cards">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="card"
            onClick={() => goToCategory(cat.id)}
          >
            <img src={cat.image} alt={cat.title} />

            <div className="card-overlay" style={{ pointerEvents: "auto" }}>
              <h3>{cat.title}</h3>
              <p>{cat.description}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToCategory(cat.id);
                }}
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <Navbar username={username} />

      {/* 🔹 NEW CLEAN LAYOUT */}
      <div className="page-layout">
        {/* NAV */}
        <div className="nav-wrapper">
          {renderNavButtons()}
        </div>

        {/* CONTENT */}
        <div className="content-wrapper">
          {renderCards()}
        </div>
      </div>

      <Footer />
    </>
  );
}