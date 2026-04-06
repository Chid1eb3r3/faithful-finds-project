import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CreatorPhoto from "./assets/images/Creator.jpeg";
import "./AboutPage.css";

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      
      <main className="about-main">
        <section className="about-hero">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About Faithful Finds</h1>
            <p className="about-hero-subtitle">
              Where faith meets purpose in every purchase
            </p>
          </div>
        </section>

        <section className="about-story">
          <div className="container">
            <div className="about-section">
              <div className="about-content">
                <h2 className="about-section-title">Our Story</h2>
                <p className="about-text">
                  Faithful Finds was born from a simple but powerful observation: 
                  meaningful, faith-inspired products were scattered across countless stores,
                  making it difficult to find items that truly resonate with purpose, belief, and identity.
                </p>
                <p className="about-text">
                  What started as a small idea quickly grew into a vision — to create a space where faith, 
                  culture, and everyday living come together seamlessly. 
                  A place where you don’t have to search endlessly to find something that speaks to your heart.
                </p>
                <p className="about-text">
                  We created Faithful Finds to bring these pieces together in one carefully curated collection. 
                  Every item is chosen with intention, not just for its design, 
                  but for the message it carries — to inspire, uplift, and help you express what matters most.
                </p>
                <p className="about-text">
                  More than just a marketplace, Faithful Finds is a reflection of the belief that 
                  faith can be lived, shared, and seen in the little things we carry with us every day.
                </p>
              </div>
              <div className="about-image">
                <div className="about-image-placeholder">📿</div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-mission">
          <div className="container">
            <h2 className="about-section-title">Our Mission</h2>
            <p className="about-mission-text">
              To connect people with products that inspire faith, positivity, and purpose in everyday life. 
              We believe even the smallest items can carry deep meaning — pieces that speak to the heart, 
              uplift the spirit, and reflect what truly matters. Our mission is to make it easy to discover 
              thoughtful, faith-inspired items that encourage daily living, strengthen belief, 
              and create meaningful connections through both personal use and gifting.
            </p>
            <div className="about-mission-stats">
              <div className="mission-stat">
                <span className="stat-number">25+</span>
                <span className="stat-label">Curated Items</span>
              </div>
              <div className="mission-stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Categories</span>
              </div>
              <div className="mission-stat">
                <span className="stat-number">Faith</span>
                <span className="stat-label">Focused</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-offer">
          <div className="container">
            <h2 className="about-section-title">What We Offer</h2>
            <div className="about-offer-grid">
              <div className="offer-item">
                <div className="offer-icon">🙏</div>
                <h3>Faithful Artifacts</h3>
                <p>Carefully selected crosses, prayer items, 
                  and meaningful symbols that reflect and strengthen your faith.</p>
              </div>

              <div className="offer-item">
                <div className="offer-icon">🧵</div>
                <h3>Cultural Collection</h3>
                <p>Beautiful heritage pieces, from traditional beads to 
                  handcrafted items that celebrate culture and identity.</p>
              </div>

              <div className="offer-item">
                <div className="offer-icon">✨</div>
                <h3>Inspirational Pieces</h3>
                <p>Thoughtfully designed items, from motivational quotes to affirmations 
                  that uplift and inspire daily living.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-unique">
          <div className="container">
            <div className="about-section">
              <div className="about-image">
                <div className="about-image-placeholder">💎</div>
              </div>
                <div className="about-content">
                  <h2 className="about-section-title">Why Choose Faithful Finds?</h2>
                  <ul className="about-unique-list">
                    <li>✅ Thoughtfully curated, faith-inspired collection</li>
                    <li>✅ Simple and seamless shopping experience</li>
                    <li>✅ Meaningful, purpose-driven products</li>
                    <li>✅ Quick and secure checkout</li>
                    <li>✅ Easy order tracking and history</li>
                  </ul>
                </div>
            </div>
          </div>
        </section>

        <section className="about-creator">
          <div className="container">
            <div className="creator-section">
              {/* Creator Image */}
              <div className="creator-image">
                <img 
                  src={CreatorPhoto}  
                  alt="Chimezie .E. Chidiebere"
                  className="creator-photo"
                />
              </div>

              {/* Creator Content */}
              <div className="creator-content">
                <h2 className="about-section-title">Meet Your Creator</h2>
                <h3 className="creator-name">Chimezie .E. Chidiebere</h3>
                <p className="creator-school">Student at Middlesex University</p>
                
                <p className="creator-text">
                  I built Faithful Finds because I noticed how difficult it was to find meaningful, 
                  faith-inspired products all in one place. As a student passionate about both 
                  technology and faith, I wanted to create something that combines clean, modern 
                  design with products that truly matter — items that strengthen belief, celebrate 
                  culture, and inspire daily living.
                </p>
                
                <p className="creator-text">
                  This isn't just a store to me — it's a mission to make it easy for people to 
                  express their faith through beautiful, purposeful products. Every line of code 
                  and every curated item reflects my belief that technology can serve a higher purpose.
                </p>

                <div className="creator-stats">
                  <div className="stat-item">
                    <span className="stat-number">1</span>
                    <span>Visionary</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">∞</span>
                    <span>Passion</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">MDX</span>
                    <span>Student</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-values">
          <div className="container">
            <h2 className="about-section-title">Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">🙌</div>
                <h3>Faith</h3>
                <p>Every product reflects belief</p>
              </div>
              <div className="value-item">
                <div className="value-icon">⭐</div>
                <h3>Quality</h3>
                <p>Curated with care</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🎯</div>
                <h3>Purpose</h3>
                <p>More than just products</p>
              </div>
              <div className="value-item">
                <div className="value-icon">💎</div>
                <h3>Simplicity</h3>
                <p>Clean shopping experience</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}