# Friyo — Product Catalogue & WhatsApp Enquiry Website

A clean, responsive React + Vite showcase website for **Friyo**, styled in a warm brown-and-white palette and built for direct **Enquiry Now** flows via WhatsApp (with no cart or checkout).

## Features

- **15 Catalogue Products across 4 Categories** (sourced from `Product Catalogue (A4).pdf`):
  - **Bakery & Café Premixes (7):** Waffle & Pancake Premix, Cake Premix, Donut Premix (Bake or Fry), Choco Lava Cake Premix, Spanish Churros Premix (Quick Prep), Brownie Premix (Triple & Single Choco), Crepe Premix (Sweet & Savoury)
  - **Ice Cream & Frozen (4):** Premium Ice Cream Premix, Gelato Premix (Italian Style), Softy Premix (1 kg → 5 kg mix), Cone Premix (Bake In-House)
  - **Hot Chocolate (1):** Hot Chocolate Premix
  - **Spreads & Toppings (3):** Whipping Cream Premix, Jelly Crystals, Spreads & Fillings (22 flavours including Sugar-Free variants)
- **4 Dedicated Category Studios (`CategoryAtelier.jsx`):** Every category — **Bakery & Café Premixes**, **Ice Cream & Frozen**, **Hot Chocolate**, and **Spreads & Toppings** — features the same dark-espresso & porcelain-white interactive studio card with product selection, live flavour switching, batch recipe calculations, and WhatsApp enquiry.
- **All-in-One & Individual Flavour Photos (`src/assets/flavours/`):** Choosing `All` shows the full assortment photograph from `Product Catalogue (A4).pdf`, while selecting any of the **102 individual flavours** switches the showcase image to that specific isolated flavour.
- **Multi-Item Enquiry Tray (`EnquiryTray.jsx`):** Shortlist multiple products & flavours (`Add to Enquiry Tray`) without checkout or prices, and send one consolidated enquiry straight to WhatsApp.

## Configure Your WhatsApp Number

Open `src/config/whatsapp.js` and replace `YAHA_APNA_NUMBER_LIKHO` with your WhatsApp business number (country code + mobile number, without `+` or spaces):

```js
// Example for India (+91): "919876543210"
export const WHATSAPP_NUMBER = '919876543210';
```

## Tech Stack

- **React** (`^18.3.1`) & **React DOM** (`^18.3.1`)
- **Vite** (`^6.0.7`) with `@vitejs/plugin-react`
- **Lucide React** (`^0.469.0`)

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── friyo-logo.png           # Favicon
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css                # Brown & white theme styles
    ├── assets/
    │   ├── friyo-logo.png       # Brand logo
    │   ├── products/            # Full-assortment photos from PDF (img-000.png - img-015.png)
    │   └── flavours/            # 102 isolated individual flavour studio photos
    ├── config/
    │   └── whatsapp.js          # WhatsApp number & message builder
    ├── data/
    │   ├── products.js          # Categories, products, flavours & recipes
    │   └── flavourImages.js     # Static imports for all 102 flavour images
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── CategoryAtelier.jsx
        ├── WhyFriyo.jsx
        ├── EnquirySection.jsx
        ├── EnquiryTray.jsx
        └── Footer.jsx
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```
