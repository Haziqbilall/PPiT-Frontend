# IndusIoT Project Structure

## Overview

This is a static website for IndusIoT - An Industrial IoT Platform. The site uses React (via CDN), Tailwind CSS, and runs directly in the browser without a build step.

## Folder Structure

```
PPiT/
├── index.html              # Homepage
├── products.html           # Products page
├── pricing.html            # Pricing page
├── contact.html            # Contact form page
├── technology.html         # Technology details page
├── privacy.html            # Privacy policy page
├── terms.html              # Terms of service page
│
├── js/                     # JavaScript files
│   ├── app.js              # Homepage logic
│   ├── products-app.js     # Products page logic
│   ├── pricing-app.js      # Pricing page logic
│   ├── contact-app.js      # Contact form logic
│   ├── technology-app.js   # Technology page logic
│   ├── privacy-app.js      # Privacy page logic
│   └── terms-app.js        # Terms page logic
│
├── components/             # React components (shared)
│   ├── Header.js           # Navigation header
│   ├── Footer.js           # Footer with links
│   ├── Layout.js           # Layout wrapper
│   └── home/               # Homepage components
│       ├── Hero.js         # Hero section
│       ├── About.js        # About section
│       ├── Problem.js      # Problem section
│       ├── Markets.js      # Target markets
│       └── Leadership.js   # Leadership section
│
└── trickle/                # Additional assets
    ├── assets/             # Assets like JSON files
    ├── notes/              # Project notes
    └── rules/              # Design system rules
        └── design_system.md
```

## How to Run

### Option 1: Direct Browser Access (Simplest)

1. Navigate to the project folder
2. Double-click any HTML file (e.g., `index.html`)
3. It will open in your default browser

### Option 2: Local Development Server (Recommended)

**Using Python:**

```bash
python -m http.server 8000
```

Then open: http://localhost:8000

**Using Node.js:**

```bash
npx http-server -p 8000
```

Then open: http://localhost:8000

## Technology Stack

- **React 18** - UI framework (loaded via CDN)
- **React DOM 18** - React rendering
- **Babel Standalone** - JSX compilation in browser
- **Tailwind CSS** - Utility-first CSS framework (loaded via CDN)
- **Lucide Icons** - Icon library

## Pages

- **index.html** - Landing page with hero, about, problem, markets, and leadership sections
- **products.html** - Detailed product showcase (IndusStream, IndusStore, IndusConnect)
- **pricing.html** - Pricing tiers and plans
- **contact.html** - Contact form for inquiries
- **technology.html** - Technical architecture details
- **privacy.html** - Privacy policy
- **terms.html** - Terms of service

## CSS Linting Warnings

You may see CSS warnings about `@apply` directives in your editor. These are harmless - `@apply` is valid Tailwind CSS syntax. The warnings appear because VS Code's CSS validator doesn't recognize Tailwind directives, but they work perfectly in the browser.

## File Naming Convention

- HTML files: `kebab-case.html` (e.g., `products.html`)
- JS files: `kebab-case-app.js` (e.g., `products-app.js`)
- Components: `PascalCase.js` (e.g., `Header.js`, `Footer.js`)

## Development Notes

- All HTML files load components from the `components/` folder
- Each page has its own dedicated `-app.js` file in the `js/` folder
- Shared components are in `components/` and can be used across all pages
- The site is serverless and runs entirely client-side
- No build process required - just open HTML files in a browser
