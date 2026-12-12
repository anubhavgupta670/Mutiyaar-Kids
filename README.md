
# Mutiyaar Kids

### Little clothes. Big personalities.

Mutiyaar Kids is a modern, responsive kidswear e-commerce
frontend built with React, Vite and Tailwind CSS.

The project combines playful visual branding with a complete
demonstration shopping experience.

> This is a frontend demonstration project created for
> educational and portfolio purposes. No real transactions
> or payments are processed.

---

## Features

### Shopping Experience

- Catalogue of 24 products across four categories
- Product search with live suggestions
- Category, colour and size filtering
- Product sorting
- Individual product details
- Product image galleries
- Size selection
- Related products
- Recently viewed products
- Persistent shopping cart
- Persistent wishlist
- Shopping bag drawer
- Quantity management
- Coupon codes
- Shipping calculations
- Simulated checkout
- Order confirmation
- Local order history

### Website Pages

- Home
- Shop
- Product Details
- Collections
- About
- Journal
- Journal Articles
- Contact
- FAQ
- Size Guide
- Shipping and Returns
- Privacy Policy
- Terms and Conditions
- Wishlist
- Cart
- Checkout
- Order Confirmation
- Order History
- Custom 404 Page

### User Interface

- Responsive mobile-first layout
- Playful pastel colour palette
- Custom brand typography
- Scroll reveal animations
- Scroll progress indicator
- Interactive product cards
- Live search overlay
- Promotional coupon banner
- Branded loading screen
- Error recovery screen
- Toast notifications
- Custom favicon

### Performance and Accessibility

- Optimized WebP photographs
- Automated image manifest generation
- Route-based lazy loading
- JavaScript code splitting
- React Suspense
- React error boundaries
- Lazy-loaded product photographs
- Dynamic page titles
- Dynamic metadata
- Keyboard navigation
- Visible focus indicators
- Reduced-motion support
- Skip-to-content navigation

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend user interface |
| Vite | Development and production builds |
| JavaScript | Application logic |
| Tailwind CSS | Responsive styling |
| React Router | Client-side routing |
| Motion | Animations |
| Lucide React | Interface icons |
| React Hot Toast | Notifications |
| Context API | Shared shopping state |
| LocalStorage | Browser-side persistence |
| Sharp | Image optimization |
| ESLint | Code quality |
| Rollup Plugin Visualizer | Bundle analysis |

---

## Getting Started

### Prerequisites

- A Node.js version supported by the installed Vite version
- npm
- Git (optional)

### Installation

Open a terminal inside the project directory.

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development URL is:

http://localhost:5173/

### Production Build

```bash
npm run build
```

The optimized production files are generated inside `dist/`.

### Preview Production Build

```bash
npm run preview
```

The default preview URL is:

http://localhost:4173/

### Code Quality

```bash
npm run lint
```

---

## Project Structure

```text
mutiyaar-kids-react/
├── public/
│   ├── images/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── hero-campaign.webp
│   │   ├── about-editorial.webp
│   │   └── product-still-life.webp
│   └── favicon.svg
├── scripts/
│   ├── generate-images.mjs
│   └── optimize-images.mjs
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## Image Management

The website uses an automated image manifest to connect
product and category photographs with the catalogue.

To optimize photographs:

```bash
npm run images:optimize
```

Optimized photographs are generated in a separate
`optimized-images/` directory.

Original photographs are not automatically overwritten.

After reviewing and integrating optimized photographs,
regenerate the image manifest:

```bash
npm run images:manifest
```

---

## Product Categories

| Category | Products |
|----------|----------|
| Tops | 6 |
| Matching Sets | 6 |
| Dresses | 6 |
| Bottoms | 6 |
| Total | 24 |

---

## Demo Shopping

The shopping experience is entirely simulated.

Shopping carts, wishlists and demo orders are stored
locally in the visitor's browser.

The project does not include:

- A production backend
- A customer database
- Real payment processing
- Real order fulfilment
- Email delivery services
- Production authentication

### Demo Coupon

Use the following demonstration coupon during checkout:

```text
WELCOME10
```

---

## Design Philosophy

Mutiyaar Kids celebrates childhood through playful colours,
expressive typography and comfortable everyday clothing.

### Brand Palette

| Colour | Hex |
|--------|-----|
| Warm Cream | #fff9ef |
| Coral | #ff775f |
| Sunshine Yellow | #ffda65 |
| Lavender | #ded2f7 |
| Sage Green | #dce8c8 |
| Charcoal | #25231f |

---

## Performance Testing

The project includes image compression, route-based
code splitting and production bundle analysis.

Desktop and mobile Lighthouse audits are pending.

Performance scores will be documented after final testing.

---

## Privacy

This project is a demonstration website.

Browser-side storage is used to maintain shopping
preferences and simulated order history.

No real payment details should be entered.

Search engine indexing is intentionally discouraged
through noindex metadata.

---

## Deployment

The project can be deployed as a static React application.

The hosting provider must support client-side routing
or provide an appropriate SPA fallback configuration.

Deployment details will be added after hosting is configured.

---

## Image Credits and Usage

Product and category photographs may originate from
third-party sources.

All photographs remain the property of their respective
copyright holders.

Reuse permissions must be verified before distributing
or publicly deploying the project.

Unlicensed photographs should be replaced with original
or appropriately licensed alternatives.

---

## Project Status

- Core frontend development: Complete
- Shopping functionality: Implemented
- Responsive interface: Implemented
- Image optimization: Complete
- SEO and accessibility improvements: Implemented
- Bundle analysis: Complete
- Lighthouse testing: Pending
- Final regression testing: Pending
- Deployment: Pending

---

## Acknowledgements

Built using open-source frontend technologies.

Created as an educational and portfolio demonstration
of a modern e-commerce shopping experience.

---

### Mutiyaar Kids

Little clothes. Big personalities.
