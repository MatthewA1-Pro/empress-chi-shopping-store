import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2>NEON<span className="text-gradient">STORE</span></h2>
          <p>The future of eCommerce is glowing.</p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h3>Shop</h3>
            <ul>
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Trending</a></li>
              <li><a href="#">Sale</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} NeonStore. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
