import '../style/RestaurantFooter.css';

const RestaurantFooter = () => {
  // Capture dynamic validation context for agency-grade rendering
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bistro-footer">
      <div className="container footer-grid">
        
        {/* Column 1: Brand Pitch & Social Links */}
        <div className="footer-col-brand">
          <a href="#hero" className="footer-logo">
            <span className="logo-icon">🍽️</span>
            <span className="logo-text">The Larkana<span className="logo-highlight">Bistro</span></span>
          </a>
          <p className="brand-pitch">
            Redefining the local culinary landscape with extraordinary recipes, elite hygiene standards, and moments worth sharing.
          </p>
          <div className="footer-social-row">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link-icon" aria-label="Facebook">📘</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link-icon" aria-label="Instagram">📸</a>
            <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="social-link-icon" aria-label="WhatsApp Hotline">💬</a>
          </div>
        </div>

        {/* Column 2: Quick Links Navigation */}
        <div className="footer-col-links">
          <h4 className="footer-title">Explore</h4>
          <ul className="footer-links-list">
            <li><a href="#hero">Home Base</a></li>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#menu">Interactive Menu</a></li>
            <li><a href="#specials">Chef Specials</a></li>
            <li><a href="#reservation">Book A Table</a></li>
          </ul>
        </div>

        {/* Column 3: Timing Mechanics */}
        <div className="footer-col-hours">
          <h4 className="footer-title">Operating Hours</h4>
          <ul className="hours-meta-list">
            <li>
              <span className="day-label">Monday - Thursday</span>
              <span className="time-value">04:00 PM - 12:00 AM</span>
            </li>
            <li>
              <span className="day-label">Friday - Sunday</span>
              <span className="time-value">04:00 PM - 01:00 AM</span>
            </li>
            <li className="kitchen-alert">
              <span className="alert-dot"></span> Last Order: 45 mins before close
            </li>
          </ul>
        </div>

        {/* Column 4: Location Parameters */}
        <div className="footer-col-contact">
          <h4 className="footer-title">Find Us</h4>
          <p className="contact-meta-text">
            📍 VIP Road, Near Civic Centre,<br />
            Larkana, Sindh, Pakistan
          </p>
          <p className="contact-meta-text">
            📞 +92 (300) 123-4567
          </p>
          <a 
            href="https://maps.google.com" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-footer-map"
          />
        </div>

      </div>

      {/* Sub-Footer Bottom Attribution Strip */}
      <div className="sub-footer-strip">
        <div className="container sub-footer-flex">
          <p className="copyright-notice">
            © {currentYear} The Larkana Bistro. All Rights Reserved.
          </p>
          <p className="agency-attribution">
            Engineered with passion by{' '}
            <a 
              href="https://webnaid.vercel.app" 
              target="_blank" 
              rel="noreferrer" 
              className="agency-brand"
            >
              Webnaid Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default RestaurantFooter;