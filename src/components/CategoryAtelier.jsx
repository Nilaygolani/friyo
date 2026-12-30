import { useMemo, useState } from 'react';
import {
  Beaker,
  Check,
  ChefHat,
  Layers,
  MessageCircle,
  Plus,
} from 'lucide-react';
import { getFlavourSwatch } from '../data/products';

const ALL_FLAVOURS_KEY = '__ALL__';

function formatWeight(grams) {
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${Number.isInteger(kg) ? kg : kg.toFixed(2)} kg`;
  }
  return `${Math.round(grams)} g`;
}

const SPREAD_SUBFILTERS = [
  { id: 'all', label: 'All 22' },
  { id: 'sugar-free', label: 'Sugar-Free (4)' },
  { id: 'indian', label: 'Indian Heritage' },
  { id: 'crunchy', label: 'Crunchy' },
];

export default function CategoryAtelier({
  sectionId,
  stepNumber,
  eyebrow,
  titleLead,
  titleAccent,
  subtitle,
  Icon,
  products,
  activeProductId,
  onSelectProduct,
  trayItems,
  onAddToTray,
  onEnquiryClick,
}) {
  const [internalProductId, setInternalProductId] = useState(products[0].id);
  const currentProductId = activeProductId || internalProductId;

  const product = useMemo(
    () => products.find((p) => p.id === currentProductId) || products[0],
    [products, currentProductId]
  );

  // Per-product flavour & mode selections preserved nicely
  const [selectedFlavourByProduct, setSelectedFlavourByProduct] = useState({});
  const [batchGrams, setBatchGrams] = useState(1000);
  const [modeIndexByProduct, setModeIndexByProduct] = useState({});
  const [spreadFilter, setSpreadFilter] = useState('all');

  const selectedFlavour =
    selectedFlavourByProduct[product.id] ?? ALL_FLAVOURS_KEY;
  const isAllSelected = selectedFlavour === ALL_FLAVOURS_KEY;

  const handleProductPick = (prodId) => {
    setInternalProductId(prodId);
    if (onSelectProduct) onSelectProduct(prodId);
    setSpreadFilter('all');
  };

  const handleFlavourPick = (flv) => {
    setSelectedFlavourByProduct((prev) => ({
      ...prev,
      [product.id]: flv,
    }));
  };

  const visibleFlavours = useMemo(() => {
    if (product.id !== 'spreads-and-fillings' || spreadFilter === 'all') {
      return product.flavours;
    }
    return product.flavours.filter((flv) => {
      const f = flv.toLowerCase();
      if (spreadFilter === 'sugar-free') return f.includes('sugar free');
      if (spreadFilter === 'indian') {
        return (
          f.includes('paan') ||
          f.includes('rasmalai') ||
          f.includes('peda') ||
          f.includes('mawa')
        );
      }
      if (spreadFilter === 'crunchy') return f.includes('crunchy');
      return true;
    });
  }, [product, spreadFilter]);

  const activeImage = isAllSelected
    ? product.image
    : product.flavourImages?.[selectedFlavour] || product.image;

  const swatch = isAllSelected
    ? { color: '#4E2A1A', accent: '#E0B368' }
    : getFlavourSwatch(selectedFlavour);

  const modes = product.calculator?.modes || null;
  const modeIdx = modeIndexByProduct[product.id] || 0;
  const activeMode = modes ? modes[modeIdx] || modes[0] : null;

  const calculatedIngredients = activeMode
    ? activeMode.ingredients.map((ing) => ({
        name: ing.name,
        grams: (ing.gramsPerKg * batchGrams) / 1000,
      }))
    : [];

  const totalYieldGrams =
    batchGrams +
    calculatedIngredients.reduce((sum, item) => sum + item.grams, 0);

  const trayFlavourLabel = isAllSelected
    ? 'All Flavours Assortment'
    : selectedFlavour;

  const isInTray = trayItems.some(
    (item) =>
      item.productName === product.name && item.flavour === trayFlavourLabel
  );

  const handleEnquiry = () => {
    if (activeMode) {
      const ratioSummary = calculatedIngredients
        .map((i) => `${i.name}: ${formatWeight(i.grams)}`)
        .join(', ');

      onEnquiryClick(
        `Hello Friyo! I would like to enquire about *${product.name}*` +
          (modes.length > 1 ? ` (${activeMode.label})` : '') +
          `.\n*Flavour:* ${trayFlavourLabel}` +
          `\n*Sample Batch Plan:* ${formatWeight(batchGrams)} premix (${ratioSummary} → ~${formatWeight(
            totalYieldGrams
          )} output)` +
          `\n\nPlease share wholesale pricing, pack sizes, and availability.`
      );
      return;
    }

    onEnquiryClick(
      `Hello Friyo! I would like to enquire about *${product.name}*.\n` +
        `*Selected Flavour:* ${trayFlavourLabel}\n\n` +
        `Please share pack sizes, wholesale pricing, and sample availability.`
    );
  };

  return (
    <section id={sectionId} className="lab-section">
      <div className="container">
        <div className="lab-shell">
          {/* Left Dark Espresso Showcase */}
          <div className="lab-left">
            <div>
              <span className="atelier-eyebrow atelier-eyebrow--dark">
                {Icon ? <Icon size={14} /> : <Beaker size={14} />}
                {stepNumber} • {eyebrow}
              </span>
              <h2 className="lab-title">
                {titleLead} <em>{titleAccent}</em>
              </h2>
              <p className="lab-desc">{subtitle}</p>
            </div>

            <div className="flavour-orb-card">
              <div
                className={`flavour-orb ${isAllSelected ? 'flavour-orb--all' : ''}`}
                style={{ backgroundColor: swatch.color }}
              >
                <img
                  key={`orb-${product.id}-${selectedFlavour}`}
                  src={activeImage}
                  alt={
                    isAllSelected
                      ? `${product.name} — All ${product.flavours.length} flavours`
                      : `${product.name} — ${selectedFlavour}`
                  }
                  className="flavour-orb-img lab-photo-fade"
                />
              </div>
              <div className="flavour-orb-meta">
                <strong>
                  {isAllSelected
                    ? `All ${product.flavours.length} Flavours`
                    : selectedFlavour}
                </strong>
                <span>
                  {product.code} • {product.name}
                </span>
              </div>
            </div>

            <div className="lab-photo-thumb">
              <img
                key={`${product.id}-${selectedFlavour}`}
                src={activeImage}
                alt={
                  isAllSelected
                    ? `${product.name} — All ${product.flavours.length} flavours`
                    : `${product.name} — ${selectedFlavour}`
                }
                className="lab-photo-fade"
              />
              <span className="lab-photo-pill">
                {isAllSelected
                  ? `All ${product.flavours.length} Flavours View`
                  : selectedFlavour}
              </span>
            </div>
          </div>

          {/* Right Crisp Porcelain White Interactive Control Card */}
          <div className="lab-panel">
            <div>
              <div className="lab-label">
                <span>
                  1. {products.length > 1 ? 'Select Product Name' : 'Product'}
                </span>
                <span>{product.code}</span>
              </div>

              {products.length > 1 ? (
                <div className="lab-product-pills" role="tablist">
                  {products.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={item.id === product.id}
                      className={`lab-product-pill ${
                        item.id === product.id ? 'active' : ''
                      }`}
                      onClick={() => handleProductPick(item.id)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="lab-single-product-title">{product.name}</div>
              )}

              <p className="lab-product-desc">{product.description}</p>
            </div>

            <div>
              <div className="lab-label">
                <span>2. Select Flavour (Photo Updates Live)</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  {visibleFlavours.length > 3 && (
                    <span className="mobile-swipe-hint">Swipe →</span>
                  )}
                  <span>{product.flavours.length} Available</span>
                </span>
              </div>

              {product.id === 'spreads-and-fillings' && (
                <div className="lab-subfilter-row">
                  {SPREAD_SUBFILTERS.map((sf) => (
                    <button
                      key={sf.id}
                      type="button"
                      className={`mood-pill ${
                        spreadFilter === sf.id ? 'active' : ''
                      }`}
                      onClick={() => setSpreadFilter(sf.id)}
                    >
                      {sf.label}
                    </button>
                  ))}
                </div>
              )}

              <div
                className={`lab-flavour-strip ${
                  visibleFlavours.length > 5 ? 'lab-flavour-strip--dense' : ''
                }`}
              >
                <button
                  type="button"
                  className={`swatch-pill ${isAllSelected ? 'active' : ''}`}
                  onClick={() => handleFlavourPick(ALL_FLAVOURS_KEY)}
                >
                  <Layers size={13} />
                  All ({product.flavours.length})
                </button>

                {visibleFlavours.map((flv) => {
                  const sw = getFlavourSwatch(flv);
                  const isSugarFree = flv.toLowerCase().includes('sugar free');
                  return (
                    <button
                      key={flv}
                      type="button"
                      className={`swatch-pill ${
                        selectedFlavour === flv ? 'active' : ''
                      } ${isSugarFree ? 'sugar-free' : ''}`}
                      onClick={() => handleFlavourPick(flv)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ backgroundColor: sw.color }}
                      />
                      {flv}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeMode ? (
              <>
                {modes.length > 1 && (
                  <div>
                    <div className="lab-label">
                      <span>Preparation Method</span>
                    </div>
                    <div className="lab-mode-row">
                      {modes.map((m, idx) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`lab-mode-btn ${
                            modeIdx === idx ? 'active' : ''
                          }`}
                          onClick={() =>
                            setModeIndexByProduct((prev) => ({
                              ...prev,
                              [product.id]: idx,
                            }))
                          }
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div className="lab-label">
                    <span>3. Premix Batch Size</span>
                    <strong
                      style={{ color: 'var(--brown-900)', fontSize: '0.92rem' }}
                    >
                      {formatWeight(batchGrams)} Premix
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={250}
                    max={5000}
                    step={250}
                    value={batchGrams}
                    onChange={(e) => setBatchGrams(Number(e.target.value))}
                    className="lab-slider"
                    aria-label={`${product.name} batch weight in grams`}
                  />
                </div>

                <div className="lab-results-box">
                  <div className="lab-ing-grid">
                    <div className="lab-ing-item">
                      <span className="lab-ing-val">
                        {formatWeight(batchGrams)}
                      </span>
                      <span className="lab-ing-name">Friyo Premix</span>
                    </div>
                    {calculatedIngredients.map((ing) => (
                      <div key={ing.name} className="lab-ing-item">
                        <span className="lab-ing-val">
                          {formatWeight(ing.grams)}
                        </span>
                        <span className="lab-ing-name">{ing.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="lab-total-bar">
                    <span>
                      Estimated Prepared Yield:{' '}
                      <strong>~{formatWeight(totalYieldGrams)}</strong>
                    </span>
                    <span
                      style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}
                    >
                      {activeMode.note}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="lab-results-box">
                <div
                  className="lab-label"
                  style={{ marginBottom: '0.55rem' }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ChefHat size={14} />
                    Serving &amp; Café Usage
                  </span>
                  <span>{product.badge}</span>
                </div>

                <p
                  style={{
                    margin: '0 0 0.8rem',
                    fontSize: '0.9rem',
                    color: 'var(--brown-900)',
                  }}
                >
                  {product.usageNote}
                </p>

                <div className="lab-highlights-row">
                  {product.highlights.map((tag) => (
                    <span key={tag} className="modal-highlight-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="lab-actions-row">
              <button
                type="button"
                className={`btn btn-outline-brown ${isInTray ? 'in-tray' : ''}`}
                onClick={() => onAddToTray(product.name, trayFlavourLabel)}
              >
                {isInTray ? <Check size={16} /> : <Plus size={16} />}
                {isInTray ? 'Added to Tray' : 'Add to Enquiry Tray'}
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleEnquiry}
              >
                <MessageCircle size={17} />
                Enquiry Now on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
