import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h2>🍴 Foodie</h2>

          <p>
            Delicious food, delivered fast to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/about">About</Link>
        </div>

        {/* Customer */}
        <div className="footer-section">
          <h3>Customer</h3>

          <Link to="/my-orders">My Orders</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/profile">Profile</Link>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <p>📧 support@foodie.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Chennai, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Foodie. All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;