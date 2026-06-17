import { useState, useEffect } from "react";
import "../style/Navbar.css";

const RestaurantHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll height to apply dynamic background contrast blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`bistro-header ${isScrolled ? "header-scrolled" : ""}`}>
      <div className="container header-flex-layout">
        {/* Brand Identity / Logo */}
        <a href="#hero" className="bistro-logo-link">
          <span className="logo-icon">🍽️</span>
          <span className="logo-text">
            The Larkana<span className="logo-highlight">Bistro</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          className={`bistro-nav-bar ${isMobileMenuOpen ? "nav-active" : ""}`}
        >
          <ul className="nav-links-list">
            <li>
              <a href="#hero" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
                Our Story
              </a>
            </li>
            <li>
              <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>
                Menu
              </a>
            </li>
            <li>
              <a href="#specials" onClick={() => setIsMobileMenuOpen(false)}>
                Specials
              </a>
            </li>
            <li>
              <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)}>
                Reviews
              </a>
            </li>
            <li className="mobile-only-cta">
              <a
                href="#reservation"
                className="btn-nav-reserve"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book A Table
              </a>
            </li>
          </ul>
        </nav>

        {/* Action Call Trigger Element */}
        <div className="header-actions-zone">
          <a href="#reservation" className="btn-nav-reserve desktop-only-cta">
            Book A Table
          </a>

          {/* Mobile Hamburger Trigger */}
          <button
            className={`mobile-hamburger-trigger ${isMobileMenuOpen ? "burger-active" : ""}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span className="burger-line"></span>
            <span className="burger-line"></span>
            <span className="burger-line"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default RestaurantHeader;
