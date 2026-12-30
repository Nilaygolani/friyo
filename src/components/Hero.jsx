import { useState } from 'react';
import {
  ArrowDown,
  Coffee,
  Croissant,
  IceCreamCone,
  MessageCircle,
  Utensils,
} from 'lucide-react';
import { heroSpreadImg, friyoLogo } from '../data/products';

const HOTSPOTS = [
  {
    label: 'Waffle & Pancake',
    categoryId: 'bakery-cafe',
    productId: 'waffle-pancake-premix',
  },
  {
    label: 'Molten Lava Cake',
    categoryId: 'bakery-cafe',
    productId: 'choco-lava-cake-premix',
  },
  {
    label: 'Italian Gelato',
    categoryId: 'ice-cream-frozen',
    productId: 'gelato-premix',
  },
  {
    label: 'Hot Chocolate',
    categoryId: 'hot-chocolate',
    productId: 'hot-chocolate-premix',
  },
  {
    label: '22 Artisan Spreads',
    categoryId: 'spreads-toppings',
    productId: 'spreads-and-fillings',
  },
];

const JUMP_CARDS = [
  {
    id: 'bakery-cafe',
    title: 'Bakery & Café Premixes',
    meta: '7 Products • Waffles, Cakes, Donuts',
    Icon: Croissant,
  },
  {
    id: 'ice-cream-frozen',
    title: 'Ice Cream & Frozen',
    meta: '4 Products • Gelato, Softy, Cones',
    Icon: IceCreamCone,
  },
  {
    id: 'hot-chocolate',
    title: 'Hot Chocolate',
    meta: '1 kg → 5 kg Drink • 4 Flavours',
    Icon: Coffee,
  },
  {
    id: 'spreads-toppings',
    title: 'Spreads & Toppings',
    meta: '3 Products • 22 Spreads & Cream',
    Icon: Utensils,
  },
];

const MARQUEE_FLAVOURS = [
  'Belgian Chocolate',
  'Kolkata Paan',
  'Italian Style Gelato',
  'Mathura Peda (Sugar Free)',
  'Spanish Churros',
  'Turmeric Hot Chocolate',
  'Rasmalai Pistachio',
  'Bourbon Black Choco',
  'Red Velvet Cheese Cream',
  'Rajbhog Ice Cream',
];

export default function Hero({ onEnquiryClick, onJumpToProduct }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section id="home" className="atelier-hero">
        <div className="atelier-hero-grain" aria-hidden="true" />

        <div className="container atelier-hero-grid">
          <div>
            <div className="hero-crest-row">
              <div className="logo-medallion logo-medallion--lg">
                <img src={friyoLogo} alt="Friyo Emblem" />
              </div>
              <div>
                <span className="atelier-eyebrow atelier-eyebrow--dark">
                  FRIYO CULINARY ATELIER
                </span>
              </div>
            </div>

            <h1 className="hero-atelier-title">
              Where <em>Velvet Cocoa</em> Meets Pure Café Craft.
            </h1>

            <p className="hero-atelier-desc">
              Explore all 4 Friyo product studios — pick any product name and
              flavour to preview its dedicated photograph, live batch recipe,
              and send an instant WhatsApp enquiry.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() =>
                  onEnquiryClick(
                    'Hello Friyo! I explored your Atelier website and would like to enquire about wholesale premixes & spreads.'
                  )
                }
              >
                <MessageCircle size={18} />
                Enquiry Now on WhatsApp
              </button>

              <a href="#bakery-cafe" className="btn btn-glass-light">
                Explore All 4 Categories
                <ArrowDown size={17} />
              </a>
            </div>

            <div className="hero-metrics">
              <div>
                <span className="hero-metric-val">15</span>
                <span className="hero-metric-lbl">Signature Product Lines</span>
              </div>
              <div>
                <span className="hero-metric-val">102</span>
                <span className="hero-metric-lbl">Individual Flavour Views</span>
              </div>
              <div>
                <span className="hero-metric-val">5 kg+</span>
                <span className="hero-metric-lbl">Yield per 1 kg Softy/Choco</span>
              </div>
            </div>
          </div>

          <div
            className="hero-stage"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="hero-arch-frame"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="hero-arch-inner">
                <img
                  src={heroSpreadImg}
                  alt="Friyo complete assortment of waffles, cakes, softy cones, ice cream, lava cakes, brownies, hot chocolate and spreads"
                />
              </div>
            </div>

            <div className="hero-hotspot-row" aria-label="Quick product preview">
              {HOTSPOTS.map((spot) => (
                <button
                  key={spot.productId}
                  type="button"
                  className="hotspot-pill"
                  onClick={() =>
                    onJumpToProduct(spot.categoryId, spot.productId)
                  }
                >
                  <span className="hotspot-dot" />
                  {spot.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <svg
          className="hero-wave"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#ffffff"
            d="M0,36 C240,76 480,0 720,34 C960,68 1200,12 1440,38 L1440,72 L0,72 Z"
          />
        </svg>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_FLAVOURS, ...MARQUEE_FLAVOURS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee-item">
              <span className="marquee-gem" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="category-jump-strip" aria-label="Jump to Product Category">
        <div className="container category-jump-grid">
          {JUMP_CARDS.map(({ id, title, meta, Icon }) => (
            <button
              key={id}
              type="button"
              className="category-jump-card"
              onClick={() => scrollToSection(id)}
            >
              <span className="category-jump-icon">
                <Icon size={19} />
              </span>
              <span>
                <span className="category-jump-title">{title}</span>
                <span className="category-jump-meta">{meta}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
