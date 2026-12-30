import friyoLogo from '../assets/friyo-logo.png';
import heroSpreadImg from '../assets/products/img-000.png';
import waffleImg from '../assets/products/img-001.png';
import cakeImg from '../assets/products/img-002.png';
import donutImg from '../assets/products/img-003.png';
import lavaCakeImg from '../assets/products/img-004.png';
import churrosImg from '../assets/products/img-005.png';
import brownieImg from '../assets/products/img-006.png';
import crepeImg from '../assets/products/img-007.png';
import iceCreamImg from '../assets/products/img-008.png';
import gelatoImg from '../assets/products/img-009.png';
import softyImg from '../assets/products/img-010.png';
import coneImg from '../assets/products/img-011.png';
import hotChocolateImg from '../assets/products/img-012.png';
import whippingCreamImg from '../assets/products/img-013.png';
import jellyCrystalsImg from '../assets/products/img-014.png';
import spreadsFillingsImg from '../assets/products/img-015.png';
import { FLAVOUR_IMAGES } from './flavourImages';

export { friyoLogo, heroSpreadImg };

export const CATEGORIES = [
  {
    id: 'all',
    name: 'All Products',
    subtitle: 'Complete Friyo wholesale & café catalogue (15 product lines)',
  },
  {
    id: 'bakery-cafe',
    name: 'Bakery & Café Premixes',
    subtitle: 'Waffles, pancakes, cakes, donuts, lava cakes, churros, brownies and crepes',
  },
  {
    id: 'ice-cream-frozen',
    name: 'Ice Cream & Frozen',
    subtitle: 'Scoopable ice cream, Italian-style gelato, soft serve and baked cones',
  },
  {
    id: 'hot-chocolate',
    name: 'Hot Chocolate',
    subtitle: 'Velvety, café-style hot chocolate in seconds',
  },
  {
    id: 'spreads-toppings',
    name: 'Spreads & Toppings',
    subtitle: 'Whipping cream, jelly crystals, and 22 spreads and fillings',
  },
];

export const MOOD_FILTERS = [
  { id: 'all', label: 'Everything' },
  { id: 'vegan', label: '100% Vegan' },
  { id: 'sugar-free', label: 'Sugar-Free Options' },
  { id: 'indian', label: 'Indian Heritage Flavours' },
  { id: 'high-yield', label: '1 kg → 5 kg+ Yield' },
];

export function getFlavourSwatch(flavour) {
  const f = (flavour || '').toLowerCase();
  if (f.includes('black') || f.includes('charcoal') || f.includes('bourbon')) {
    return { color: '#241E1C', accent: '#6B5C54' };
  }
  if (f.includes('belgian') || f.includes('choco') || f.includes('brownie') || f.includes('hazelnut') || f.includes('milk chocolate') || f.includes('dark chocolate')) {
    return { color: '#4E2A1A', accent: '#8E5336' };
  }
  if (f.includes('red velvet') || f.includes('strawberry') || f.includes('raspberry')) {
    return { color: '#9E2A3B', accent: '#D86B7A' };
  }
  if (f.includes('paan') || f.includes('green mango') || f.includes('pistachio')) {
    return { color: '#4C7A43', accent: '#90BD83' };
  }
  if (f.includes('coffee') || f.includes('mocha')) {
    return { color: '#6E4730', accent: '#B68362' };
  }
  if (f.includes('mango') || f.includes('rajbhog') || f.includes('pineapple') || f.includes('turmeric') || f.includes('lemon') || f.includes('butterscotch') || f.includes('orange')) {
    return { color: '#D99326', accent: '#F2C56D' };
  }
  if (f.includes('rose') || f.includes('guava') || f.includes('bubblegum')) {
    return { color: '#D46581', accent: '#F2A9BC' };
  }
  if (f.includes('currant')) {
    return { color: '#5A2B5E', accent: '#9A639E' };
  }
  return { color: '#E8D8BF', accent: '#C6A16B' };
}

export const RAW_PRODUCTS = [
  {
    id: 'waffle-pancake-premix',
    code: 'NO. 01',
    name: 'Waffle & Pancake Premix',
    categoryId: 'bakery-cafe',
    categoryName: 'Bakery & Café Premixes',
    image: waffleImg,
    badge: '100% Vegan • Water-Based',
    moods: ['vegan'],
    description:
      'One premix, two bestsellers. Just add water for crisp-edged Belgian waffles or soft, fluffy pancakes — no eggs, no milk, no guesswork. Fully water-based and vegan, so every guest can order it.',
    highlights: ['Vegan & Eggless', 'Water-Based', 'Dual Waffle / Pancake'],
    flavours: [
      'French Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
      'Premium Black',
    ],
    recipe: [
      '1000 g Waffle / Pancake Premix',
      '850 g Water',
      '100 g Oil or Butter (optional)',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Standard Batter',
          ingredients: [
            { name: 'Water', gramsPerKg: 850 },
            { name: 'Oil or Butter (optional)', gramsPerKg: 100 },
          ],
          note: 'Mix smooth; rest 5 mins for crisp Belgian waffle edges or fluffy pancakes.',
        },
      ],
    },
  },
  {
    id: 'cake-premix',
    code: 'NO. 02',
    name: 'Cake Premix',
    categoryId: 'bakery-cafe',
    categoryName: 'Bakery & Café Premixes',
    image: cakeImg,
    badge: 'Regular & Whole Wheat Vegan',
    moods: ['vegan', 'indian'],
    description:
      'Bake consistently soft, moist sponges batch after batch. Available in a regular vegan range and a whole wheat vegan range, including our signature Kolkata Paan.',
    highlights: ['Regular Vegan Range', 'Whole Wheat Vegan Range', 'Moist Sponge'],
    flavours: [
      'French Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
      'Bourbon Black Choco',
      'Kolkata Paan',
    ],
    recipe: [
      '1000 g Cake Premix',
      '265 g Oil or Butter',
      '550 g Water',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Sponge Ratio',
          ingredients: [
            { name: 'Oil or Butter', gramsPerKg: 265 },
            { name: 'Water', gramsPerKg: 550 },
          ],
          note: 'Available in both Regular Vegan and Whole Wheat Vegan formulations.',
        },
      ],
    },
  },
  {
    id: 'donut-premix',
    code: 'NO. 03',
    name: 'Donut Premix (Bake or Fry)',
    categoryId: 'bakery-cafe',
    categoryName: 'Bakery & Café Premixes',
    image: donutImg,
    badge: 'Bake or Fry • 2-in-1',
    moods: [],
    description:
      'Works two ways: bake in a donut maker for a lighter, lower-oil donut, or fry for the classic golden finish. Same premix, two menus.',
    highlights: ['Donut Maker Compatible', 'Classic Fryer Finish', 'Consistent Rise'],
    flavours: [
      'French Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
      'Premium Black',
    ],
    recipe: [
      'Donut maker (baking): 1000 g premix, 100 g oil or butter, 750 g water',
      'Fryer (frying): 1000 g premix, 100 g oil or butter, 200 g water',
    ],
    calculator: {
      modes: [
        {
          id: 'bake',
          label: 'Donut Maker (Bake)',
          ingredients: [
            { name: 'Oil or Butter', gramsPerKg: 100 },
            { name: 'Water', gramsPerKg: 750 },
          ],
          note: 'Pourable batter tuned for lighter, lower-oil baked counter donuts.',
        },
        {
          id: 'fry',
          label: 'Classic Fryer',
          ingredients: [
            { name: 'Oil or Butter', gramsPerKg: 100 },
            { name: 'Water', gramsPerKg: 200 },
          ],
          note: 'Kneadable dough ratio for crisp golden-ring fried donuts.',
        },
      ],
    },
  },
  {
    id: 'choco-lava-cake-premix',
    code: 'NO. 04',
    name: 'Choco Lava Cake Premix',
    categoryId: 'bakery-cafe',
    categoryName: 'Bakery & Café Premixes',
    image: lavaCakeImg,
    badge: '9-Min Bake • Molten Core',
    moods: ['indian'],
    description:
      'The dessert everyone orders, now foolproof. A rich crust with a flowing molten centre, baked in just 9 minutes.',
    highlights: ['9-Minute Bake', 'Flowing Molten Centre', 'Foolproof Consistency'],
    flavours: [
      'Choco Lava',
      'Red Velvet Lava',
      'Green Paan Lava',
    ],
    recipe: [
      '1000 g Lava Cake Premix',
      '400 g Water',
      '550 g Oil',
      'Baking: 9 min at 230°C (top) / 210°C (bottom)',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: '9-Min Molten Bake',
          ingredients: [
            { name: 'Water', gramsPerKg: 400 },
            { name: 'Oil', gramsPerKg: 550 },
          ],
          note: 'Bake 9 minutes at 230°C (top) / 210°C (bottom) for a warm flowing core.',
        },
      ],
    },
  },
  {
    id: 'spanish-churros-premix',
    code: 'NO. 05',
    name: 'Spanish Churros Premix (Quick Prep)',
    categoryId: 'bakery-cafe',
    categoryName: 'Bakery & Café Premixes',
    image: churrosImg,
    badge: 'Quick Prep • Café Upsell',
    moods: [],
    description:
      'Pipe, fry and serve authentic Spanish churros with a crunchy ridge and soft centre. Pair them with our hot chocolate for an easy upsell.',
    highlights: ['Crunchy Ridge', 'Soft Interior', 'Pairs with Hot Chocolate'],
    flavours: [
      'French Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
      'Premium Black',
    ],
    recipe: [
      '1000 g Churros Premix',
      '80 g Oil or Butter',
      '500 g Water',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Pipe & Fry',
          ingredients: [
            { name: 'Oil or Butter', gramsPerKg: 80 },
            { name: 'Water', gramsPerKg: 500 },
          ],
          note: 'Pipe star-tip ridges directly into oil; serve warm with Friyo Hot Chocolate or Spreads.',
        },
      ],
    },
  },
  {
    id: 'brownie-premix',
    code: 'NO. 06',
    name: 'Brownie Premix (Triple & Single Choco)',
    categoryId: 'bakery-cafe',
    categoryName: 'Bakery & Café Premixes',
    image: brownieImg,
    badge: 'Triple & Single Choco',
    moods: [],
    description:
      'Two ranges for two price points: indulgent Triple Chocolate (Belgian Chocolate, Black Chocolate, Coffee Bits, Red Velvet) and everyday Single Chocolate (French Vanilla, Red Velvet, Belgian Chocolate).',
    highlights: ['Triple Chocolate Range', 'Single Chocolate Range', 'OTG Oven Ready'],
    flavours: [
      'Belgian Chocolate',
      'Black Chocolate',
      'Coffee Bits',
      'Red Velvet',
      'French Vanilla',
    ],
    recipe: [
      '1000 g Brownie Premix',
      '200 g Oil or Butter',
      '550 g Water',
      'Baking: 180°C for 45 min (OTG oven)',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'OTG Fudge Slab',
          ingredients: [
            { name: 'Oil or Butter', gramsPerKg: 200 },
            { name: 'Water', gramsPerKg: 550 },
          ],
          note: 'Bake at 180°C for 45 minutes in an OTG oven for crackly tops & fudgy slices.',
        },
      ],
    },
  },
  {
    id: 'crepe-premix',
    code: 'NO. 07',
    name: 'Crepe Premix (Sweet & Savoury)',
    categoryId: 'bakery-cafe',
    categoryName: 'Bakery & Café Premixes',
    image: crepeImg,
    badge: 'Sweet & Savoury',
    moods: [],
    description:
      'Pour, swirl and fold. A smooth batter that spreads thin and stays pliable — perfect for Nutella-style dessert crepes or savoury fillings.',
    highlights: ['Thin & Pliable', 'Sweet & Savoury Menus', 'Smooth Batter'],
    flavours: [
      'French Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
    ],
    recipe: [
      '1000 g Crepe Premix',
      '20 g Oil',
      '900 g Water',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Thin Pliable Batter',
          ingredients: [
            { name: 'Oil', gramsPerKg: 20 },
            { name: 'Water', gramsPerKg: 900 },
          ],
          note: 'Spreads ultra-thin on hot crepe plates and folds cleanly without cracking.',
        },
      ],
    },
  },
  {
    id: 'premium-ice-cream-premix',
    code: 'NO. 08',
    name: 'Premium Ice Cream Premix',
    categoryId: 'ice-cream-frozen',
    categoryName: 'Ice Cream & Frozen',
    image: iceCreamImg,
    badge: '14 Flavours • Scoopable',
    moods: ['sugar-free', 'indian'],
    description:
      'Rich, smooth, scoopable ice cream with hot milk or hot water. 14 flavours that cover global classics and Indian favourites like Rajbhog, Kolkata Paan and Green Mango.',
    highlights: ['Hot Milk or Hot Water', '14 Global & Indian Flavours', 'Sugar-Free Cream Optional'],
    flavours: [
      'Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
      'Charcoal Black',
      'Strawberry',
      'Black Currant',
      'Butterscotch',
      'Kolkata Paan',
      'Orange',
      'Mango',
      'Rajbhog',
      'Green Mango',
      'Rose',
      'Pineapple',
    ],
    recipe: [
      '1000 g Ice Cream Premix',
      '2860 g Hot Milk / Hot Water',
      '280 g Fresh Cream, sugar-free (optional)',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Scoopable Base',
          ingredients: [
            { name: 'Hot Milk / Hot Water', gramsPerKg: 2860 },
            { name: 'Fresh Cream, sugar-free (optional)', gramsPerKg: 280 },
          ],
          note: 'Dissolve in hot liquid, chill & churn for dense, creamy scoopable tubs.',
        },
      ],
    },
  },
  {
    id: 'gelato-premix',
    code: 'NO. 09',
    name: 'Gelato Premix (Italian Style)',
    categoryId: 'ice-cream-frozen',
    categoryName: 'Ice Cream & Frozen',
    image: gelatoImg,
    badge: 'Italian Style • Dense & Silky',
    moods: ['sugar-free', 'indian'],
    description:
      'Developed by a team trained in Italian dessert-making. Dense, silky gelato with a clean finish — in flavours from Black Bourbon to Choco Brownie.',
    highlights: ['Italian Formulation', 'Dense & Silky Texture', 'Clean Finish'],
    flavours: [
      'French Vanilla',
      'Belgian Chocolate',
      'Kolkata Paan',
      'Black Bourbon',
      'Red Velvet',
      'Strawberry',
      'Choco Brownie',
    ],
    recipe: [
      '1000 g Gelato Premix',
      '2860 g Hot Milk / Hot Water',
      '280 g Fresh Cream, sugar-free (optional)',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Artisan Gelato',
          ingredients: [
            { name: 'Hot Milk / Hot Water', gramsPerKg: 2860 },
            { name: 'Fresh Cream, sugar-free (optional)', gramsPerKg: 280 },
          ],
          note: 'Developed by specialists trained in Italian dessert-making for silky mouthfeel.',
        },
      ],
    },
  },
  {
    id: 'softy-premix',
    code: 'NO. 10',
    name: 'Softy Premix (1 kg → 5 kg mix)',
    categoryId: 'ice-cream-frozen',
    categoryName: 'Ice Cream & Frozen',
    image: softyImg,
    badge: '1 kg → 5 kg+ Yield • 15 Flavours',
    moods: ['sugar-free', 'indian', 'high-yield'],
    description:
      'A soft-serve base that runs smoothly through your machine and holds a perfect swirl. 15 flavours, and one 1 kg pack makes over 5 kg of mix.',
    highlights: ['5 kg+ Output per 1 kg', 'Smooth Machine Flow', 'Holds Perfect Swirl'],
    flavours: [
      'French Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
      'Premium Black',
      'Strawberry',
      'Black Currant',
      'Butterscotch',
      'Kolkata Paan',
      'Orange',
      'Mango',
      'Rajbhog',
      'Green Mango',
      'Rose',
      'Lemon',
      'Pineapple',
    ],
    recipe: [
      '1000 g Softy Premix',
      '4000 g Hot Milk / Hot Water',
      '200 g Fresh Cream, sugar-free (optional)',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'High-Yield Machine Mix',
          ingredients: [
            { name: 'Hot Milk / Hot Water', gramsPerKg: 4000 },
            { name: 'Fresh Cream, sugar-free (optional)', gramsPerKg: 200 },
          ],
          note: '1 kg pack produces over 5 kg of smooth soft-serve mix that holds crisp swirls.',
        },
      ],
    },
  },
  {
    id: 'cone-premix',
    code: 'NO. 11',
    name: 'Cone Premix (Bake In-House)',
    categoryId: 'ice-cream-frozen',
    categoryName: 'Ice Cream & Frozen',
    image: coneImg,
    badge: 'Bake In-House',
    moods: [],
    description:
      'Fresh-baked cones are a theatre-and-aroma win at the counter. Crisp, sturdy cones in four flavours that match our ice cream and softy ranges.',
    highlights: ['Counter Aroma Appeal', 'Crisp & Sturdy', 'Matches Ice Cream & Softy'],
    flavours: [
      'French Vanilla',
      'Red Velvet',
      'Belgian Chocolate',
      'Premium Black',
    ],
    recipe: [
      '1000 g Cone Premix',
      '800 g Water',
      '300 g Oil / Melted Butter',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Crisp Waffle Cones',
          ingredients: [
            { name: 'Water', gramsPerKg: 800 },
            { name: 'Oil / Melted Butter', gramsPerKg: 300 },
          ],
          note: 'Bake and roll warm cones right at the counter for irresistible aroma.',
        },
      ],
    },
  },
  {
    id: 'hot-chocolate-premix',
    code: 'NO. 12',
    name: 'Hot Chocolate Premix',
    categoryId: 'hot-chocolate',
    categoryName: 'Hot Chocolate',
    image: hotChocolateImg,
    badge: '1 kg → 5 kg Drink',
    moods: ['high-yield'],
    description:
      'Velvety, café-style hot chocolate in seconds. One 1 kg pack makes 5 kg of drink, with on-trend flavours like Turmeric and Coffee Mocha.',
    highlights: ['Ready in Seconds', '5 kg Drink per 1 kg', 'Hot Milk or Water'],
    flavours: [
      'Belgian Chocolate',
      'Turmeric',
      'Bourbon Black',
      'Coffee Mocha',
    ],
    recipe: [
      '1000 g Hot Chocolate Premix',
      '4000 g Hot Milk / Hot Water',
    ],
    calculator: {
      modes: [
        {
          id: 'standard',
          label: 'Café Hot Beverage',
          ingredients: [
            { name: 'Hot Milk / Hot Water', gramsPerKg: 4000 },
          ],
          note: 'Whisk or steam for seconds — 1 kg pack yields 5 kg of thick café hot chocolate.',
        },
      ],
    },
  },
  {
    id: 'whipping-cream-premix',
    code: 'NO. 13',
    name: 'Whipping Cream Premix',
    categoryId: 'spreads-toppings',
    categoryName: 'Spreads & Toppings',
    image: whippingCreamImg,
    badge: 'Light & Stable',
    moods: [],
    description:
      'Whips up light and holds its shape for piping, frosting and topping shakes — in flavours that match our cake range.',
    highlights: ['Holds Shape', 'Piping & Frosting', 'Shake Toppings'],
    flavours: [
      'Vanilla',
      'Belgian Chocolate',
      'Red Velvet',
    ],
    recipe: null,
    usageNote:
      'Designed to match our cake premix range for effortless frosting, piping, and beverage topping. Enquire on WhatsApp for preparation ratio & storage guide.',
  },
  {
    id: 'jelly-crystals',
    code: 'NO. 14',
    name: 'Jelly Crystals',
    categoryId: 'spreads-toppings',
    categoryName: 'Spreads & Toppings',
    image: jellyCrystalsImg,
    badge: 'Clear & Firm Set',
    moods: [],
    description:
      'Vibrant, fruity jelly crystals that set clear and firm — ideal for layered desserts, cake tops and kids’ menus.',
    highlights: ['Clear & Firm Set', '5 Vibrant Fruit Flavours', 'Cake Tops & Sundaes'],
    flavours: [
      'Orange',
      'Raspberry',
      'Black Currant',
      'Pink Guava',
      'Mango',
    ],
    recipe: null,
    usageNote:
      'Quick-setting clear fruit jelly ideal for layered desserts, parfaits, cake glazes, and kids’ menus. Enquire on WhatsApp for pack sizes & bulk pricing.',
  },
  {
    id: 'spreads-and-fillings',
    code: 'NO. 15',
    name: 'Spreads & Fillings',
    categoryId: 'spreads-toppings',
    categoryName: 'Spreads & Toppings',
    image: spreadsFillingsImg,
    badge: '22 Flavours • Sugar-Free Options',
    moods: ['sugar-free', 'indian'],
    description:
      'Fill, drizzle and top. From Premium Hazelnut and Belgian Chocolate to Indian twists like Rasmalai Pistachio and Mathura Peda — with sugar-free options for health-conscious menus.',
    highlights: ['22 Artisan Flavours', '4 Sugar-Free Variants', 'Crunchy & Smooth Textures'],
    flavours: [
      'Hazelnut Choco (Sugar Free)',
      'Mathura Peda (Sugar Free)',
      'Milk Chocolate (Sugar Free)',
      'Dark Chocolate (Sugar Free)',
      'White Chocolate',
      'Belgian Chocolate',
      'Dark Chocolate',
      'Banarasi Crunchy Paan',
      'Premium Hazelnut',
      'Chocolate Butterscotch',
      'Crunchy Almond Choco',
      'Rasmalai Pistachio',
      'Milk Chocolate',
      'Cookies N Cream',
      'Almond White Choco',
      'Crunchy Red Velvet Cheese Cream',
      'Crunchy Coffee Mocha',
      'Crunchy Bourbon Black Choco',
      'Bourbon Whisky Choco',
      'Crunchy Orange',
      'Crunchy Mawa Malai',
      'Bubblegum',
    ],
    recipe: null,
    usageNote:
      'Ready-to-use spreads & fillings for waffles, crepes, donuts, brownies, gelato swirls, and pastry centers. Available in 22 flavours including 4 Sugar-Free varieties.',
  },
];

export const PRODUCTS = RAW_PRODUCTS.map((product) => ({
  ...product,
  flavourImages: FLAVOUR_IMAGES[product.id] || {},
}));
