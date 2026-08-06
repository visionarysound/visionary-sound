# Visionary Sound — Official Website

**See Beyond Vision.** The official startup website for Visionary Sound — an AI-powered
mobility system (Smart AI Glasses + Smart Cane) for visually impaired people.

Premium light theme built on the official brand colors — Deep Navy + Bright Orange on
white — with soft-shadow cards, scroll animations and a fully responsive layout — built with pure **HTML, CSS and Vanilla JavaScript**. No frameworks, no build
step, no dependencies beyond Google Fonts and Font Awesome (CDN).

---

## Folder Structure

```
Visionary-Sound/
│
├── index.html            # All 12 sections, semantic + SEO-optimized
│
├── css/
│   ├── style.css         # Design tokens, layout, components
│   ├── animations.css    # Keyframes, scroll-reveal system, blobs
│   └── responsive.css    # Tablet + mobile breakpoints
│
├── js/
│   ├── main.js           # Loader, navbar, mobile menu, FAQ, forms, back-to-top
│   ├── animations.js     # Intersection Observer reveals, typing, mouse glow, progress bar
│   ├── counter.js        # Animated statistics counters
│   └── particles.js      # Canvas particle network (hero background)
│
├── assets/
│   ├── images/           # Product photos (placeholders used for now)
│   ├── icons/            # Extra SVG icons
│   └── logo/             # Brand assets
│
├── favicon.ico
└── README.md
```

## Sections

1. **Hero** — typing animation, particle canvas, orange CTAs, dedicated poster placeholder
2. **About** — emotional, non-technical story + Mission & Vision cards
3. **Our Research Journey** — field-research story + 5-photo placeholder gallery (NGO visit, user conversations, discussions, testing, field observations)
4. **Our Technology** — 8 plain-language cards (Smart Vision, Obstacle Detection, Safe Navigation, Voice Guidance, Vibration Feedback, Real-Time Assistance, AI Decisions, Always Ready)
5. **Features** — interactive hover cards, simplified wording
6. **How It Works** — 7-step animated timeline centered on the **Virtual Tactile Path**, with a highlighted core step and vibration explainer
7. **Demo Video** — responsive 16:9 frame, ready for your video (see below)
8. **Product Showcase** — 5 render placeholders (Smart Glasses, Smart Cane, Complete System, Hardware View, Product in Use) with descriptions
7. **Why Choose Us** — Normal Cane vs Visionary Sound comparison table
8. **Statistics** — animated counters (accuracy, response time, FPS, safety)
9. **Testimonials** — 3 user/partner cards
10. **FAQ** — single-open animated accordion
11. **Contact** — validated form, map placeholder, email/phone/location
12. **Footer** — quick links, socials, newsletter, copyright

## Highlights

- **Design system** — CSS custom properties for colors, type, radius and motion
- **Glassmorphism** — `backdrop-filter` cards with subtle borders
- **Scroll animations** — Intersection Observer reveal system with automatic sibling staggering
- **Performance** — deferred scripts, particle canvas pauses off-screen and on hidden tabs, `passive` scroll listeners
- **Accessibility** — semantic landmarks, `aria-expanded` accordion/menu, visible focus rings, screen-reader labels, `prefers-reduced-motion` fully respected
- **SEO** — meta description, Open Graph, Twitter cards, canonical URL, semantic headings
- **Responsive** — desktop → tablet → mobile with a glass slide-in navigation drawer

## Run Locally

No build step needed. Either:

- Double-click `index.html`, or
- Serve it (recommended, for correct font/CDN behavior):

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Then open `http://localhost:8000`.

## Deploy

Works out of the box on **GitHub Pages, Netlify, Vercel** or any static host —
just upload the folder.

## Customize

- **Colors / fonts** → edit the `:root` tokens at the top of `css/style.css` (navy `#1B2B5C`, orange `#F97316`, gold `#FBAF3C`, tints `#F8FAFF` / `#FFF8F1`)
- **Typing phrases** → `phrases` array in `js/animations.js`
- **Statistics** → `data-target` attributes in `index.html`
- **Hero poster** → the hero has a dedicated placeholder; the HTML comment there shows the one-line `<img>` swap
- **Research photos** → replace each `.photo-slot__frame` div with your photograph (comment in the HTML shows how)
- **Product renders** → same pattern in the Showcase section — 5 frames waiting for your AI renders
- **Demo video** → open `index.html`, find the `DEMO VIDEO` section: the comment there shows exactly what to paste (local `<video>` or YouTube `<iframe>`) in place of the placeholder
- **Logo** → official logo lives at `assets/logo/visionary-sound-logo.png` (navbar, footer, loader, favicon all use it); it sits directly on the white theme, with a light chip only on the navy footer
- **Social links** → footer icons are in place with empty `href="#"` — paste your profile URLs there
- **Posters** → both provided posters are kept in `assets/images/` for whenever you need them (`poster-daylight.png` is ~20 MB — compress before using on a page)
- **Contact form backend** → wire the submit handler in `js/main.js` to Formspree, EmailJS or your API

---

© 2026 Visionary Sound · Made with purpose in Gwalior, India
