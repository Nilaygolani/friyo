import { MessageCircle } from 'lucide-react';
import { CATEGORIES, friyoLogo } from '../data/products';

export default function Footer({ onEnquiryClick }) {
  const jumpToCategory = (catId) => {
    const el = document.getElementById(catId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div className="logo-medallion logo-medallion--lg">
                <img src={friyoLogo} alt="Friyo Logo" />
              </div>
              <div>
                <div className="footer-brand-name">FRIYO</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gold-400)' }}>
                  Dessert &amp; Premix Atelier
                </div>
              </div>
            </div>

            <p className="footer-desc">
              Supplying cafés, dessert parlours, bakeries, and food brands with
              consistent waffle, cake, ice cream, gelato, softy, hot chocolate,
              and artisan spread formulations.
            </p>

            <button
              type="button"
              className="btn btn-gold"
              onClick={() =>
                onEnquiryClick(
                  'Hello Friyo! I would like to request wholesale details and product samples.'
                )
              }
            >
              <MessageCircle size={17} />
              Enquiry Now on WhatsApp
            </button>
          </div>

          <div>
            <h4>Category Studios</h4>
            <ul className="footer-links">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <button type="button" onClick={() => jumpToCategory(cat.id)}>
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#bakery-cafe">Bakery &amp; Café Premixes</a>
              </li>
              <li>
                <a href="#ice-cream-frozen">Ice Cream &amp; Frozen</a>
              </li>
              <li>
                <a href="#hot-chocolate">Hot Chocolate</a>
              </li>
              <li>
                <a href="#spreads-toppings">Spreads &amp; Toppings</a>
              </li>
              <li>
                <a href="#enquiry">Bulk &amp; Café Enquiry</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Friyo. All rights reserved.</span>
          <span>Wholesale &amp; Café Supply Enquiries via WhatsApp</span>
        </div>
      </div>
    </footer>
  );
}
