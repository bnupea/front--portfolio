# 🛒 Skills: E-Commerce Websites

A comprehensive guide to the skills, tools, designers, and sources you need to build premium, high-converting e-commerce storefronts.

---

## 1. Core Technical Skills

### Frontend Architecture
- **Headless Commerce:** Decouple frontend from backend for full design freedom
  - **Shopify Hydrogen + Oxygen** — React-based, edge-rendered Shopify storefronts (35%+ faster page loads)
  - **MedusaJS** — Open-source headless commerce engine (great for custom builds)
  - **Commerce.js** — Lightweight headless API for flexible storefronts
- **Frameworks:** Next.js (App Router) for SSR/SSG, or Remix for nested layouts and data loading
- **TypeScript:** Essential for complex product logic, cart state, and checkout flows

### Product Display & Interaction
- **Image Optimization:** Multiple format support (WebP, AVIF), responsive `srcset`, zoom-on-hover, 360° product views
- **Product Filtering & Search:** Faceted search (by price, size, color), instant results with Algolia or Meilisearch
- **Product Galleries:** Carousel/slider components, video integration, AR product previews (emerging trend)
- **Quick View Modals:** Allow customers to preview products without leaving the current page

### Cart & Checkout
- **Cart State Management:** Zustand or React Context for persistent cart (synced with localStorage)
- **Edge Cases:** Handle out-of-stock, quantity limits, pricing changes, abandoned carts
- **Checkout UX:** Single-page checkout, guest checkout option, address autocomplete (Google Places API)
- **Post-Purchase:** Order confirmation, tracking integration, email receipts

### Payment Gateway Integration
- **Global:** Stripe (cards, Apple Pay, Google Pay), PayPal
- **Kazakhstan-Specific (Critical):**
  - **Kaspi Pay API** — The dominant payment method in KZ. Integration is non-negotiable.
  - **Halyk Bank API** — Second-largest bank. Essential for full market coverage.
  - **Forte Bank / Jusan Pay** — Additional coverage for niche audiences

### Performance (Non-Negotiable for E-Commerce)
- **Core Web Vitals:** LCP < 2.5s, CLS < 0.1, INP < 200ms — every millisecond costs conversions
- **Edge Rendering:** Deploy to CDN edge (Vercel, Cloudflare Workers) for sub-100ms TTFB
- **Code Splitting:** Dynamic imports for heavy components (product galleries, review widgets)
- **Prefetching:** Preload product pages on hover for instant navigation
- **Image CDN:** Use Cloudinary or Imgix for on-the-fly image transformation and delivery

---

## 2. Design & UX Skills

### Trust & Conversion Design
- **Visual Trust Signals:** SSL badges, payment method icons, return policy badges, star ratings
- **Social Proof:** Real customer reviews (with photos), "X people bought this today", G2/Trustpilot widgets
- **Urgency & Scarcity:** "Only 3 left in stock", countdown timers (use ethically), free shipping thresholds
- **Micro-Interactions:** Satisfying "add to cart" animations, quantity steppers, wishlist hearts

### E-Commerce Layout Patterns
- **Product Grid:** Responsive grid (2 cols mobile, 3-4 cols desktop), consistent card aspect ratios
- **Product Detail Page (PDP):** Large image left / details right (desktop), sticky add-to-cart on mobile
- **Category Pages:** Breadcrumb navigation, filter sidebar (collapsible on mobile), sort options
- **Mega Navigation:** Multi-column dropdown menus with images for category browsing

### Mobile-First "App-Like" Design (2025–2026 Trends)
- **Thumb-Zone Optimization:** Place critical CTAs (Add to Cart, Buy Now) in the bottom 40% of the screen
- **Swipe Gestures:** Swipeable product galleries and category carousels
- **Sticky Elements:** Persistent cart summary, sticky "Add to Cart" bar on scroll
- **Bottom Sheet Modals:** Use slide-up sheets instead of full-page overlays for filters and size guides
- **Pull-to-Refresh:** Native app feel for browsing experiences

### Modern E-Commerce Trends (2025–2026)
- **Bento Grid Layouts:** Dashboard-inspired modular blocks mixing products, videos, and editorial content
- **Dark Aesthetics:** High-contrast dark backgrounds for luxury and premium brand perception
- **Scrollytelling for Products:** Scroll-triggered animations revealing product features step by step
- **AI-Driven Personalization:** Dynamic product recommendations, personalized hero sections
- **AR/3D Product Previews:** Interactive 3D models (Three.js, model-viewer) for furniture, fashion, electronics

---

## 3. Best Designers & Sources

### 🎨 Dribbble — Top Studios for E-Commerce Inspiration
| Studio | Specialty | Link |
|--------|-----------|------|
| **Tubik Studio** | Clean, trustworthy brand identities and shopping experiences | [dribbble.com/tubik](https://dribbble.com/tubik) |
| **Outcrowd** | Engaging, user-centric e-commerce interfaces that drive sales | [dribbble.com/outcrowd](https://dribbble.com/outcrowd) |
| **Cuberto** | High-end digital experiences with sophisticated animations | [dribbble.com/cuberto](https://dribbble.com/cuberto) |
| **six2eight** | Modern, simplified shopping experiences and checkout flows | [dribbble.com/six2eight](https://dribbble.com/six2eight) |
| **FANCY** | 3D product visualization and immersive brand storytelling | [dribbble.com/fancy-agency](https://dribbble.com/fancy-agency) |
| **Focus Lab** | Professional brand identity paired with scalable web design | [dribbble.com/focuslab](https://dribbble.com/focuslab) |

### 🐦 X (Twitter) — Developers & Designers to Follow
| Person | Handle | Why Follow |
|--------|--------|------------|
| **Addy Osmani** | [@addyosmani](https://twitter.com/addyosmani) | Google Chrome engineer. E-commerce performance & Core Web Vitals. |
| **Luke Wroblewski** | [@lukew](https://twitter.com/lukew) | Google Product Director. Mobile-first e-commerce UX, form design. |
| **Guillermo Rauch** | [@rauchg](https://twitter.com/rauchg) | Vercel CEO. Edge rendering, server components — the infra behind fast stores. |
| **Adam Wathan** | [@adamwathan](https://twitter.com/adamwathan) | Tailwind CSS creator. Efficient styling for product-heavy layouts. |
| **Kent C. Dodds** | [@kentcdodds](https://twitter.com/kentcdodds) | React patterns & testing. Build robust cart/checkout logic. |
| **Wes Bos** | [@wesbos](https://twitter.com/wesbos) | Full-stack JS educator. Practical tutorials on building real stores. |
| **Femke** | [@femkesvs](https://twitter.com/femkesvs) | Senior product designer. Authentic day-to-day design process insights. |
| **Erika Hall** | [@mulegirl](https://twitter.com/mulegirl) | Mule Design co-founder. Strategic UX perspectives. |

### 📺 YouTube — Learn by Watching
| Channel | Focus | Why Watch |
|---------|-------|-----------|
| **[JS Mastery](https://www.youtube.com/@javascriptmastery)** | Full-Stack Builds | Complete e-commerce tutorials (Next.js + Stripe + Sanity CMS). |
| **[Traversy Media](https://www.youtube.com/@TraversyMedia)** | Project Builds | Full-stack e-commerce crash courses (MERN ProShop, etc). |
| **[Web Dev Simplified](https://www.youtube.com/@WebDevSimplified)** | JS Fundamentals | Cart state management, filtering logic, React patterns. |
| **[Kevin Powell](https://www.youtube.com/@kevinpowell)** | CSS Mastery | Product grid layouts, responsive cards, hover animations. |
| **[DesignCourse](https://www.youtube.com/@DesignCourse)** | UI/UX + Code | Product page design reviews, Figma-to-code workflows. |
| **[The Net Ninja](https://www.youtube.com/@NetNinja)** | Framework Courses | Organized playlists for Next.js, Tailwind, Strapi CMS. |
| **[Fireship](https://www.youtube.com/@Fireship)** | Tech Overview | Quick overviews of headless CMS, payment APIs, new tools. |
| **[Olivier Larose](https://www.youtube.com/@olivierlarose)** | Creative Dev | Premium scroll animations, page transitions, Lenis smooth scroll. |

### 🏆 Award Platforms — Study Award-Winning Stores
| Platform | What It Is | Link |
|----------|------------|------|
| **Awwwards (E-commerce)** | Jury-evaluated e-commerce sites. Design, UX, creativity, tech. | [awwwards.com/websites/e-commerce](https://www.awwwards.com/websites/e-commerce/) |
| **CSS Design Awards** | Top digital agencies and studios, many with e-commerce work. | [cssdesignawards.com](https://www.cssdesignawards.com) |
| **Ecommerce Design Awards** | Specifically celebrates exceptional e-commerce experiences. | [ecomdesignawards.com](https://ecomdesignawards.com) |
| **Immersive Garden** | Studio known for highly immersive, artistic web experiences. | Search on Awwwards |
| **Lusion** | Advanced 3D and interactive web design studio. | Search on Awwwards |
| **MONOGRID** | Innovative digital brand experiences, often e-commerce. | Search on Awwwards |
| **Hello Monday** | Globally recognized for design & development excellence. | Search on Awwwards |
| **Dogstudio** | Award-winning creative studio, frequently Awwwards SOTD. | Search on Awwwards |

### 🔗 GitHub — Open Source E-Commerce to Study
| Repository | Best For | Key Features |
|------------|----------|--------------|
| **Shopify Hydrogen** | Official Shopify headless | React-based, Remix, edge-rendered, Oxygen hosting |
| **MedusaJS** | Open-source headless engine | Full e-commerce backend, plugin system, admin dashboard |
| **Next.js Commerce** | Vercel's e-commerce starter | Multi-provider (Shopify, Saleor, etc), App Router, Tailwind |
| **Saleor** | Enterprise headless | GraphQL API, dashboard, multi-channel |
| **Taxonomy (shadcn)** | SaaS/e-commerce hybrid | Next.js 13+, Stripe, Tailwind, authentication |

### 📌 Pinterest — Search Terms for E-Commerce Inspiration
Use these specific search terms for curated, high-quality results:
- `"E-commerce UI design"`
- `"Product page layout"`
- `"Modern Shopify store design"`
- `"Checkout flow UX"`
- `"Mobile e-commerce app design"`
- `"Dark mode e-commerce"`
- `"Luxury brand website design"`

**Pro tip:** Follow the Pinterest profiles of **Awwwards**, **Muzli**, and **Mobbin** — they curate professional-grade web design boards with real-world examples.

---

## 4. E-Commerce Reference Sites to Deconstruct

| Brand/Site | Why It's Excellent |
|------------|--------------------|
| **Apple Store** | Masterclass in product storytelling, scroll-triggered reveals, and minimal UI |
| **Allbirds** | Clean, sustainable-brand aesthetic. Perfect product page layout. |
| **Glossier** | Millennial-targeted DTC design. Soft colors, community-driven UX. |
| **Rapha** | Premium dark aesthetic, editorial content mixed with commerce. |
| **SSENSE** | Luxury fashion e-commerce. Bold typography, minimal navigation. |
| **Kaspi.kz Shop** | Dominant KZ marketplace. Study their UX patterns for local familiarity. |
| **Gymshark** | High-energy DTC fitness brand. Excellent mobile-first product pages. |

---

## 5. Actionable Framework for E-Commerce Sites

### Page Structure
1. **Header:** Logo + mega-nav + search bar + cart icon (with item count badge)
2. **Hero/Banner:** Seasonal campaign, new arrivals, or sale promotion (auto-rotating or static)
3. **Category Grid:** Visual category cards linking to filtered product lists
4. **Featured Products:** Curated "Best Sellers" or "Staff Picks" with quick-add buttons
5. **Trust Section:** Payment methods, shipping info, return policy, customer reviews
6. **Footer:** Links, newsletter signup, social media, legal pages

### Product Detail Page (PDP)
1. **Gallery:** Large main image + thumbnail strip (or swipeable on mobile) + zoom
2. **Info Panel:** Product name, price, star rating, variant selectors (size/color), quantity, "Add to Cart"
3. **Description Tabs:** Details, specifications, shipping, reviews
4. **Related Products:** "You may also like" or "Frequently bought together"

### Checkout Flow
1. **Cart Summary:** Editable quantities, remove items, promo code field, subtotal
2. **Shipping:** Address form (with autocomplete), shipping method selector
3. **Payment:** Card input, Kaspi Pay button, PayPal, Apple/Google Pay
4. **Confirmation:** Order number, estimated delivery, email receipt
