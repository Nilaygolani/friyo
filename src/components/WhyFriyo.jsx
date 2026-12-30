import { Award, CheckCircle2, Leaf, Scale } from 'lucide-react';

const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Zero Guesswork Recipes',
    description:
      'Every Friyo premix comes with calibrated gram-by-gram café ratios so every batch tastes identical across shifts and outlets.',
    Icon: Scale,
  },
  {
    num: '02',
    title: 'Vegan & Sugar-Free Ranges',
    description:
      'Water-based vegan waffle & cake premixes plus Sugar-Free Hazelnut, Mathura Peda, Milk & Dark Chocolate spreads.',
    Icon: Leaf,
  },
  {
    num: '03',
    title: 'High-Yield Café Economics',
    description:
      'Maximize counter margins — 1 kg of Softy or Hot Chocolate premix yields 5 kg+ of finished dessert or beverage.',
    Icon: Award,
  },
  {
    num: '04',
    title: '80+ Signature Flavours',
    description:
      'A balanced menu spanning Belgian Chocolate & Italian Gelato alongside beloved Indian classics like Kolkata Paan and Rajbhog.',
    Icon: CheckCircle2,
  },
];

export default function WhyFriyo() {
  return (
    <section id="why-friyo" className="why-section">
      <div className="container">
        <span className="atelier-eyebrow atelier-eyebrow--dark">
          Built for Taste &amp; Scale
        </span>
        <h2 className="section-title">
          Why Cafés, Bakeries &amp; Brands Choose <em>Friyo</em>
        </h2>
        <p className="section-subtitle">
          Formulated for commercial reliability, effortless prep, and rich
          authentic taste — whether you serve 20 plates a day or 2,000.
        </p>

        <div className="why-bento">
          {HIGHLIGHTS.map(({ num, title, description, Icon }) => (
            <div key={title} className="why-card">
              <span className="why-watermark" aria-hidden="true">
                {num}
              </span>
              <div className="why-icon">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
