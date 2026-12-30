import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { friyoLogo } from '../data/products';
import WhatsAppIcon from './WhatsAppIcon';

export default function Navbar({ onEnquiryClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="brand-link" aria-label="Friyo Home">
          <div className="logo-medallion">
            <img src={friyoLogo} alt="Friyo Logo" />
          </div>
          <div className="brand-text">
            <span className="brand-name">FRIYO</span>
            <span className="brand-tag">Dessert &amp; Premix Atelier</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#bakery-cafe" className="nav-link">
            Bakery &amp; Café
          </a>
          <a href="#ice-cream-frozen" className="nav-link">
            Ice Cream &amp; Frozen
          </a>
          <a href="#hot-chocolate" className="nav-link">
            Hot Chocolate
          </a>
          <a href="#spreads-toppings" className="nav-link">
            Spreads &amp; Toppings
          </a>
          <a href="#enquiry" className="nav-link">
            Enquire
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-enquiry-btn"
            onClick={() =>
              onEnquiryClick(
                'Hello Friyo! I would like to enquire about your product catalogue and wholesale pricing.'
              )
            }
          >
            <WhatsAppIcon size={17} color="#e6ba71" />
            <span>Enquiry Now</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <a href="#bakery-cafe" className="nav-link" onClick={handleNavClick}>
          Bakery &amp; Café Premixes
        </a>
        <a href="#ice-cream-frozen" className="nav-link" onClick={handleNavClick}>
          Ice Cream &amp; Frozen
        </a>
        <a href="#hot-chocolate" className="nav-link" onClick={handleNavClick}>
          Hot Chocolate
        </a>
        <a href="#spreads-toppings" className="nav-link" onClick={handleNavClick}>
          Spreads &amp; Toppings
        </a>
        <a href="#enquiry" className="nav-link" onClick={handleNavClick}>
          Bulk Enquiry
        </a>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            handleNavClick();
            onEnquiryClick(
              'Hello Friyo! I would like to enquire about your product catalogue and wholesale pricing.'
            );
          }}
        >
          <MessageCircle size={17} />
          Enquiry Now on WhatsApp
        </button>
      </div>
    </header>
  );
}
