// Footer.js
import { FaInstagram, FaTwitter, FaFacebookF, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="social-links">
          <a href="#" aria-label="Instagram">
            <FaInstagram /> Instagram
          </a>
          <a href="#" aria-label="Twitter">
            <FaTwitter /> Twitter
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebookF /> Facebook
          </a>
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
  );
}