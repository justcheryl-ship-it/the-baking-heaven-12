# The Baking Heaven 12

> *"Life is sweeter with a little heaven."*  
> *"Baked from scratch, made from the heart."*

## Project Overview

This is the official static web application for **The Baking Heaven 12**, developed as an **academic web development project for a real local business** in Chitradurga, Karnataka, India. It is engineered for static hosting on GitHub Pages with direct WhatsApp text-inquiry integration and zero backend server requirements.

## Business Introduction

**The Baking Heaven 12** is a home-based, preorder-only patisserie founded by **Niyathi Jain** in **Chitradurga, Karnataka**. Every bake is **100% eggless** and freshly prepared from scratch using carefully selected ingredients—offering customised celebration cakes, bento cakes, cheesecakes, dry cakes, brownies, and personalised floral & chocolate bouquets.

- **WhatsApp (Text Inquiries Only):** `+91 8792196150`
- **Instagram:** [@thebakingheaven12](https://www.instagram.com/thebakingheaven12/)

## Website Features

- **Curated Collections & Flavour Book**: Showcases Celebration Cakes, Bento Cakes, Premium & Tiered Cakes, Floral & Custom Cakes, Dry Cakes, Brownies, and tabbed menus (*Bestsellers*, *Special Flavours*, *Cheesecakes*).
- **The Cake Atelier & The Bloom Atelier**: Filterable portfolio galleries with keyboard/touch lightboxes and one-click inspiration prefill directly into the inquiry builder.
- **Unified Inquiry Builder (`Cake`, `Bouquet`, `Cake & Bouquet`)**:
  - 5-step cake inquiry wizard with category-adaptive sizing and Indian Standard Time (`Asia/Kolkata`) minimum two-day preorder validation.
  - Interactive *Build Your Bloom* customiser with flower type/count/colour choices, chocolate preferences, wrapping sheet swatches, and a live summary card.
  - Combined *Perfect Pair* celebration inquiry generating a structured, URL-encoded WhatsApp summary for user review before sending.
- **Sweet Words & Policies**: Customer feedback stationery cards with an accessible mobile carousel, editable *Leave a Little Love ♡* WhatsApp feedback composer, packaging highlights, founder story, and FAQ accordion.

## Technologies Used

- **React 19** & **TypeScript**
- **Vite** (configured with `/the-baking-heaven-12/` base path for GitHub Pages and `./` fallback for local previews)
- **Tailwind CSS v4**
- **Lucide React** icons & custom inline SVG patisserie accents

## Local Setup & Production Build

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start development server (port 3000):**
   ```bash
   npm run dev
   ```
3. **Type-check:**
   ```bash
   npm run lint
   ```
4. **Build for production:**
   ```bash
   npm run build
   ```
5. **Preview production bundle locally:**
   ```bash
   npm run preview
   ```

## Deploying to GitHub Pages

1. Create a GitHub repository named `the-baking-heaven-12` and push this project to the `main` branch.
2. In GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) automatically type-checks, builds with `GITHUB_PAGES=true` (`/the-baking-heaven-12/` base path), and deploys `./dist` to GitHub Pages on every push to `main`.
4. *(Optional)* Once live at `https://<your-username>.github.io/the-baking-heaven-12/`, update the `og:image` and `twitter:image` meta tags in `index.html` to use the full `https://` URL for social link previews.
