# Apex Solution

Marketing site for **Apex Solution** — a Superon-authorized welding electrode, filler wire, MIG wire and grinding wheel distributor in Ahmedabad, Gujarat. Built because the business had no website of its own (marketplace-only presence on IndiaMART).

**Live locally:** `npm run dev` → `http://localhost:5173`

## Screenshots

| Hero | Products | Contact |
|---|---|---|
| ![Hero](docs/screenshots/hero.png) | ![Products](docs/screenshots/products.png) | ![Contact](docs/screenshots/contact.png) |

## Stack

- [Vite](https://vitejs.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/) — brand tokens in `tailwind.config.js`
- [GSAP](https://gsap.com/) (`ScrollTrigger`) for scroll-driven reveals
- [React Router](https://reactrouter.com/) — `/`, `/privacy`, `/terms`
- [lucide-react](https://lucide.dev/) icons

Static site, no backend. The contact form is a client-side mock (idle → sending → sent) — wire it to a real endpoint or form service before relying on it to actually deliver leads.

## Content sources

Every fact on the site (established year, product catalog, pricing model, IndiaMART rating, phone number) comes from the business's real [IndiaMART supplier profile](https://www.indiamart.com/apexsolution-ahmedabad/profile.html) — see `QA/scrape-notes.md` for the full sourcing notes (gitignored, internal only). Nothing is invented: no fake reviews, no fabricated hours, no email that doesn't exist.

## Project structure

```
src/
  App.jsx           # all 9 sections (Navbar, Hero, Features, Pillars, Protocol, ServicesGrid, TrustSignals, ContactForm, Footer)
  pages/            # /privacy, /terms
  index.css         # Tailwind layers + design-system utility classes
public/
  logo.jpg          # real Apex Solution logo
  img/              # real product photos (electrodes, filler wire, grinding wheels, MIG wire)
```

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Deploy

Static output (`dist/`) — deploy to any static host (Cloudflare Pages, Netlify, Vercel). No environment variables or backend required.
