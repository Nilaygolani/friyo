import { useEffect, useState } from 'react';
import {
  ClipboardList,
  Coffee,
  Croissant,
  IceCreamCone,
  Utensils,
  X,
} from 'lucide-react';
import WhatsAppIcon from './components/WhatsAppIcon';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryAtelier from './components/CategoryAtelier';
import WhyFriyo from './components/WhyFriyo';
import EnquirySection from './components/EnquirySection';
import Footer from './components/Footer';
import EnquiryTray from './components/EnquiryTray';
import { PRODUCTS } from './data/products';
import {
  buildWhatsAppUrl,
  isWhatsAppNumberConfigured,
} from './config/whatsapp';

const CATEGORY_STUDIOS = [
  {
    categoryId: 'bakery-cafe',
    stepNumber: 'CATEGORY 01',
    eyebrow: 'BAKERY & CAFÉ PREMIXES',
    titleLead: 'Waffles, Cakes, Donuts &',
    titleAccent: 'Molten Classics.',
    subtitle:
      'Pick any bakery premix and tap a flavour to view its individual photo and live gram-by-gram café recipe.',
    Icon: Croissant,
  },
  {
    categoryId: 'ice-cream-frozen',
    stepNumber: 'CATEGORY 02',
    eyebrow: 'ICE CREAM & FROZEN',
    titleLead: 'Scoops, Italian Gelato,',
    titleAccent: 'Softy & Cones.',
    subtitle:
      'Explore 14 ice cream flavours, 7 Italian-style gelatos, 15 high-yield softy flavours, and 4 fresh-baked cone bases.',
    Icon: IceCreamCone,
  },
  {
    categoryId: 'hot-chocolate',
    stepNumber: 'CATEGORY 03',
    eyebrow: 'HOT CHOCOLATE',
    titleLead: 'Velvety Café',
    titleAccent: 'Hot Chocolate.',
    subtitle:
      'Ready in seconds with hot milk or hot water — 1 kg premix makes 5 kg of rich café-style hot beverage.',
    Icon: Coffee,
  },
  {
    categoryId: 'spreads-toppings',
    stepNumber: 'CATEGORY 04',
    eyebrow: 'SPREADS & TOPPINGS',
    titleLead: 'Whipping Cream, Jellies &',
    titleAccent: '22 Artisan Spreads.',
    subtitle:
      'Finish waffles, crepes, cakes, and sundaes with light whipping cream, clear fruit jellies, and sugar-free or crunchy spreads.',
    Icon: Utensils,
  },
];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedByCategory, setSelectedByCategory] = useState({
    'bakery-cafe': 'waffle-pancake-premix',
    'ice-cream-frozen': 'premium-ice-cream-premix',
    'hot-chocolate': 'hot-chocolate-premix',
    'spreads-toppings': 'spreads-and-fillings',
  });
  const [trayItems, setTrayItems] = useState([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [showNumberReminder, setShowNumberReminder] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, pct)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleJumpToProduct = (categoryId, productId) => {
    setSelectedByCategory((prev) => ({
      ...prev,
      [categoryId]: productId,
    }));
    const el = document.getElementById(categoryId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddToTray = (productName, flavour) => {
    setTrayItems((prev) => {
      const exists = prev.some(
        (item) => item.productName === productName && item.flavour === flavour
      );
      if (exists) {
        return prev.filter(
          (item) =>
            !(item.productName === productName && item.flavour === flavour)
        );
      }
      return [...prev, { productName, flavour }];
    });
  };

  const handleRemoveFromTray = (productName, flavour) => {
    setTrayItems((prev) =>
      prev.filter(
        (item) =>
          !(item.productName === productName && item.flavour === flavour)
      )
    );
  };

  const handleEnquiryClick = (message) => {
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');

    if (!isWhatsAppNumberConfigured()) {
      setShowNumberReminder(true);
    }
  };

  return (
    <div className="app-shell">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar onEnquiryClick={handleEnquiryClick} />

      <main>
        <Hero
          onEnquiryClick={handleEnquiryClick}
          onJumpToProduct={handleJumpToProduct}
        />

        {CATEGORY_STUDIOS.map((studio) => {
          const catProducts = PRODUCTS.filter(
            (p) => p.categoryId === studio.categoryId
          );
          return (
            <CategoryAtelier
              key={studio.categoryId}
              sectionId={studio.categoryId}
              stepNumber={studio.stepNumber}
              eyebrow={studio.eyebrow}
              titleLead={studio.titleLead}
              titleAccent={studio.titleAccent}
              subtitle={studio.subtitle}
              Icon={studio.Icon}
              products={catProducts}
              activeProductId={selectedByCategory[studio.categoryId]}
              onSelectProduct={(pid) =>
                setSelectedByCategory((prev) => ({
                  ...prev,
                  [studio.categoryId]: pid,
                }))
              }
              trayItems={trayItems}
              onAddToTray={handleAddToTray}
              onEnquiryClick={handleEnquiryClick}
            />
          );
        })}

        <WhyFriyo />

        <EnquirySection onEnquiryClick={handleEnquiryClick} />
      </main>

      <Footer onEnquiryClick={handleEnquiryClick} />

      <EnquiryTray
        isOpen={trayOpen}
        items={trayItems}
        onClose={() => setTrayOpen(false)}
        onRemoveItem={handleRemoveFromTray}
        onClearAll={() => setTrayItems([])}
        onEnquiryClick={handleEnquiryClick}
      />

      <div className="floating-stack">
        {trayItems.length > 0 && (
          <button
            type="button"
            className="floating-tray-pill"
            onClick={() => setTrayOpen(true)}
          >
            <ClipboardList size={16} />
            <span>Enquiry Tray ({trayItems.length})</span>
          </button>
        )}

        <button
          type="button"
          className="floating-wa"
          onClick={() =>
            handleEnquiryClick(
              'Hello Friyo! I would like to enquire about your products.'
            )
          }
          title="Enquiry Now on WhatsApp"
          aria-label="Enquiry Now on WhatsApp"
        >
          <WhatsAppIcon size={32} />
        </button>
      </div>

      {showNumberReminder && (
        <div className="owner-toast" role="status">
          <span>
            WhatsApp opened! Add your business number inside{' '}
            <code>src/config/whatsapp.js</code> so enquiries go straight to your
            chat.
          </span>
          <button
            type="button"
            onClick={() => setShowNumberReminder(false)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
            }}
            aria-label="Dismiss reminder"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
