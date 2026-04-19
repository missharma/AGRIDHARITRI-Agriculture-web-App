import React, { useEffect, useState, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const hamburgerRef = useRef(null);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  // Google Translate setup
  useEffect(() => {
    const addGoogleTranslate = () => {
      if (!document.getElementById('google-translate-script')) {
        window.googleTranslateElementInit = () => {
          const container = document.getElementById('google_translate_element');
          if (container && container.innerHTML.trim() === '') {
            new window.google.translate.TranslateElement(
              {
                pageLanguage: 'en',
                includedLanguages: 'en,hi',
                layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
              },
              'google_translate_element'
            );
          }
        };

        const gtScript = document.createElement('script');
        gtScript.id = 'google-translate-script';
        gtScript.type = 'text/javascript';
        gtScript.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        document.head.appendChild(gtScript);
      }
    };
    addGoogleTranslate();

    const observer = new MutationObserver(function () {
      document.body.style.top = "0px";
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"]
    });

    return () => observer.disconnect();
  }, []);

  const toggleTranslate = () => {
    const gte = document.getElementById("google_translate_element");
    if (gte) {
      gte.style.display = gte.style.display === "none" ? "inline-block" : "none";
    }
  };

  return (
    <header>
      <div className="header-container">
        <div className="logo-title">
          <img src="/img/cropLogo.png" alt="AgriDharitri Logo" />
          <h1>AgriDharitri</h1>
        </div>

        {/* Desktop nav (center) */}
        <nav className="nav-center desktop-only">
          <ul className="nav-links">
            <li><NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About Us</NavLink></li>
            <li><NavLink to="/services" className={({ isActive }) => (isActive ? 'active' : '')}>Services</NavLink></li>
            <li><NavLink to="/help" className={({ isActive }) => (isActive ? 'active' : '')}>Help</NavLink></li>
          </ul>
        </nav>

        {/* Desktop translate (right) */}
        <div className="translate-area desktop-only">
          <div id="google_translate_element" style={{ display: 'none' }}></div>
          <button onClick={toggleTranslate} className="translate-btn">🌐 Translate</button>
        </div>

        {/* Hamburger button (mobile/tablet only) */}
        <button
          ref={hamburgerRef}
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <div ref={menuRef} className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <nav>
          <ul className="mobile-nav-links">
            <li><NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About Us</NavLink></li>
            <li><NavLink to="/services" className={({ isActive }) => (isActive ? 'active' : '')}>Services</NavLink></li>
            <li><NavLink to="/help" className={({ isActive }) => (isActive ? 'active' : '')}>Help</NavLink></li>
          </ul>
        </nav>
        <div className="mobile-translate-area">
          <button onClick={toggleTranslate} className="translate-btn">🌐 Translate</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
