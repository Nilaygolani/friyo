import { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function EnquirySection({ onEnquiryClick }) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [city, setCity] = useState('');
  const [productInterest, setProductInterest] = useState('Complete Friyo Catalogue');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      'Hello Friyo! I have a product enquiry:',
      name ? `*Name:* ${name}` : null,
      business ? `*Café / Business:* ${business}` : null,
      city ? `*City:* ${city}` : null,
      `*Interested In:* ${productInterest}`,
      notes ? `*Notes / Flavours:* ${notes}` : null,
      'Please share pricing, pack sizes, and MOQ details.',
    ].filter(Boolean);

    onEnquiryClick(lines.join('\n'));
  };

  return (
    <section id="enquiry" className="enquiry-section">
      <div className="container">
        <div className="enquiry-panel">
          <div className="enquiry-info">
            <span className="section-eyebrow">Direct WhatsApp Desk</span>
            <h2 className="section-title">
              Ready to Stock Friyo at Your Café or Bakery?
            </h2>
            <p className="section-subtitle">
              We handle orders directly through personal consultation so you get
              the right premixes, sample kits, and wholesale pricing for your
              menu.
            </p>

            <ul className="enquiry-highlights">
              <li>
                <span className="enquiry-check">
                  <Check size={14} />
                </span>
                Sample packs &amp; flavour tasting enquiries
              </li>
              <li>
                <span className="enquiry-check">
                  <Check size={14} />
                </span>
                Wholesale pricing for cafés, QSRs, hotels &amp; bakeries
              </li>
              <li>
                <span className="enquiry-check">
                  <Check size={14} />
                </span>
                Direct recipe &amp; equipment compatibility guidance
              </li>
            </ul>
          </div>

          <form className="enquiry-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="enq-name">Your Name</label>
                <input
                  id="enq-name"
                  type="text"
                  placeholder="e.g. Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="enq-business">Café / Bakery Name</label>
                <input
                  id="enq-business"
                  type="text"
                  placeholder="e.g. Cocoa House Café"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="enq-city">City</label>
                <input
                  id="enq-city"
                  type="text"
                  placeholder="e.g. Mumbai / Ahmedabad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="enq-product">Product of Interest</label>
                <select
                  id="enq-product"
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                >
                  <option value="Complete Friyo Catalogue">
                    Complete Friyo Catalogue (All 15)
                  </option>
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="enq-notes">Preferred Flavours / Quantity Notes</label>
              <textarea
                id="enq-notes"
                rows={3}
                placeholder="Tell us the flavours or monthly pack quantity you are looking for..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <MessageCircle size={18} />
              Enquiry Now on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
