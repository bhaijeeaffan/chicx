# CHICX — Dark Editorial Fashion E-Commerce

A responsive, multi-page fashion e-commerce experience built with React, TypeScript, and Tailwind CSS.

## Key Features
- **Pages**: Home, Shop (with category, size, color, brand, price, search & sort filters), Product Detail (zoomable gallery, accordions, related carousel), Sale (with live countdown), Blog + Single Article view, Editorial Showcase (shoppable lookbook plates), Cart, Multi-step Checkout, Login/Sign-up, About, Contact (with interactive flagship map), and 404.
- **Persistent State**: Shopping bag, wishlist, and member session persist automatically in `localStorage`.
- **Interactions**: Autoplaying drag/swipe/keyboard 5-arch hero carousel, secondary image hover swaps, quick-view modal, slide-out cart drawer, and promo code support (`CHICX15`).

## Running Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## GitHub Pages
The `main` branch automatically builds and deploys the site to GitHub Pages. The
published URL is `https://bhaijeeaffan.github.io/chicx/`. Routes use URL hashes,
so pages continue to work when opened directly.
