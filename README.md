# CarePlus Pharmacy

A responsive fictional pharmacy website with a searchable product catalogue, persistent cart, checkout with order confirmation, and refill reminders — built with HTML, CSS and vanilla JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0b6b5e?style=flat)](https://bgp0.github.io/pharmacy-website/)

![CarePlus Pharmacy screenshot](screenshot.png)

> **Demo disclaimer:** CarePlus Pharmacy is a fictional store created to demonstrate front-end development. All products, prices, opening hours and orders are sample data. Nothing is sold here, no real order is placed, and no content on this site is medical advice. Products flagged "Prescription required" illustrate how a real pharmacy flags prescription-only items — in reality they are only dispensed against a valid prescription verified by a pharmacist.

## Overview

Neighbourhood pharmacies sell far more than prescription medicine — vitamins, skincare, baby care, first-aid supplies and everyday personal care — but many still take orders only over the counter or by phone. CarePlus Pharmacy shows how a small pharmacy can put that everyday catalogue online: customers browse and search products, build a basket, and choose home delivery or in-store pickup, while the pharmacy keeps the pharmacist-check step that healthcare retail requires.

The project is aimed at:

- **Small pharmacy owners** evaluating what an online storefront for everyday products could look like.
- **Front-end developers** who want a complete, dependency-free reference for catalogue filtering, cart state and checkout flow in vanilla JavaScript.
- **Anyone learning web development** who wants a realistic multi-feature page to read, run and extend.

Everything runs in the browser. There is no backend, no account system and no payment processing — cart, orders and reminders persist in `localStorage` so the full flow can be tried end to end on a static host such as GitHub Pages.

## Features

- **Hero with practical store info** — opening hours, delivery window and fee, free-delivery threshold, and at-a-glance stats, plus a prominent fictional-demo banner.
- **Product catalogue of 24 fictional products** across six categories: Vitamins & Supplements, Pain Relief, Skincare, Baby Care, First Aid and Personal Care (four per category). Each card shows name, category, short description, price in EGP, pack size, and a badge where relevant (**Bestseller**, **New**, or **Rx · Prescription required**). Product visuals are CSS gradients with inline SVG icons and initials — no external or hotlinked images.
- **Live search** across product name, category and description.
- **Category filter chips** with pressed-state ARIA attributes.
- **Sorting** by featured order, price (low→high / high→low) and name (A→Z / Z→A).
- **Result count** announced via an ARIA live region, and an **empty state** with a one-click "clear search & filters" action.
- **Cart drawer** (modal dialog) with add/remove, quantity +/− controls, per-line totals, subtotal, delivery fee and grand total.
- **Delivery-fee logic** — EGP 40 for home delivery, free when the subtotal reaches EGP 500, always free for in-store pickup — with a free-delivery progress bar in the cart.
- **Cart persistence** in `localStorage`, so the basket survives page reloads; stale product IDs are pruned on load.
- **Checkout form** with full name, phone, delivery-vs-pickup choice, delivery address (shown only for delivery), and cash/card-on-delivery payment choice.
- **Client-side validation** with inline error messages, `aria-invalid` states, and focus moved to the first invalid field.
- **Order confirmation** with a generated order reference (e.g. `CP-XXXXX-1234`), order summary, and the order saved to `localStorage`; the cart is cleared after ordering.
- **Prescription handling** — prescription-required items are flagged on their cards, in the cart, in a catalogue explainer note, and again at checkout, stating that a valid prescription must be verified by a pharmacist. The demo cannot accept or verify prescriptions and gives no medical advice.
- **Services section** — home delivery, free in-store blood-pressure check, refill reminders, and ask-a-pharmacist.
- **Refill reminder form** — name, phone, product (from the catalogue or "Other regular item"), frequency (7–90 days) and first reminder date, with validation, a confirmation message, a saved-reminders list, and delete. Reminders are stored in `localStorage` only; no message is actually sent.
- **FAQ accordion** with proper `aria-expanded` states.
- **Accessible, responsive layout** — skip link, labelled controls, visible focus rings, mobile navigation menu, Escape-to-close cart drawer with focus restore, and `prefers-reduced-motion` support.
- **Zero external dependencies** — no frameworks, fonts, CDNs or image requests; the whole site works offline from the file system.

## Demo

**Live demo:** https://bgp0.github.io/pharmacy-website/

Things to try:

1. Search for `vitamin`, then filter by **Skincare** and sort by price.
2. Add products until the cart passes EGP 500 and watch the delivery fee drop to free.
3. Add a prescription-required item (look for the red **Rx** badge) and read the checkout notice.
4. Check out with **Home delivery**, then again with **In-store pickup** (the address field disappears), and note the generated order reference.
5. Save a refill reminder, reload the page, and confirm it is still listed.
6. Reload mid-shop — your cart is still there.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Markup | Semantic HTML5 | Landmarks, labelled forms and dialog semantics without a framework |
| Styling | Hand-written CSS3 (custom properties, grid, flexbox) | Full control of the design system; no build step |
| Behaviour | Vanilla JavaScript (ES6+) | Catalogue, cart and checkout logic with no dependencies |
| State | In-memory state object + `localStorage` | Persistence on a static host with no backend |
| Visuals | Inline SVG icons + CSS gradients | Zero image requests; nothing hotlinked |
| Hosting | GitHub Pages (static) | Free, and the project needs no server |

## How it was built

### Architecture

The site is a single page split into three files with strict separation of concerns: `index.html` holds structure and static copy (hero, services, FAQ, footer, cart drawer skeleton), `css/style.css` holds the entire design system, and `js/main.js` holds the product data and all behaviour. Dynamic regions — filter chips, product grid, cart items, reminders — are rendered by JavaScript into placeholder containers in the HTML, so the catalogue has a single source of truth (the `PRODUCTS` array) instead of 24 hand-written cards.

### State management

A small `state` object tracks the current search text, active category, sort order and cart contents. Rendering is one-way: event handlers mutate state, then call the relevant render function (`renderProducts`, `renderCart`, `renderReminders`) which rebuilds that region's DOM from state. The cart badge, free-delivery progress bar, cart summary and checkout totals all derive from the same `cartEntries()`, `cartSubtotal()` and `deliveryFee()` helpers, so the numbers can never disagree between views.

### localStorage schema

| Key | Shape | Purpose |
|---|---|---|
| `careplus_cart_v1` | `{ [productId]: quantity }` | Basket contents, restored on load |
| `careplus_orders_v1` | Array of order objects | Placed demo orders (reference, customer, fulfilment, items, totals) |
| `careplus_reminders_v1` | Array of reminder objects | Saved refill reminders (name, phone, product, frequency, date) |

All reads/writes go through `loadJSON`/`saveJSON` wrappers with `try/catch`, so private-browsing or storage-quota failures degrade gracefully instead of breaking the page. Versioned key names (`_v1`) leave room for future schema changes.

### Key functions

- `visibleProducts()` — applies category filter, search query and sort to the catalogue.
- `renderProducts()` / `renderChips()` — rebuild the grid and filter chips; the "Add to cart" button label reflects how many of that item are already in the cart.
- `addToCart(id)` / `setQuantity(id, qty)` — mutate the cart, persist it, and re-render cart + grid.
- `deliveryFee(fulfilment, subtotal)` — single rule for the EGP 40 fee, EGP 500 free threshold and free pickup.
- `handleCheckout(event)` — validates the form, builds and stores the order, generates the reference, clears the cart and shows confirmation.
- `handleRefill(event)` / `renderReminders()` — validate, save, list and delete refill reminders.
- `escapeHtml(text)` — every user-supplied string (names, addresses, reminder fields) is escaped before being inserted into HTML.

### Responsive & accessibility approach

Layout uses CSS grid with `auto-fill`/`minmax` for the product and service grids, collapsing to a single column on small screens; below 720 px the navigation becomes a toggleable menu. Accessibility is built in rather than bolted on: a skip link, `aria-pressed` filter chips, an `aria-live` result count and toast, labelled form fields with inline errors tied to `aria-invalid`, a modal cart drawer that closes on Escape/backdrop click and restores focus, visible `:focus-visible` rings, and reduced-motion support.

### Design decisions

- **No product photography.** Real pharmacy catalogues need licensed pack shots; gradient tiles with category icons keep the demo honest, fast and fully self-contained.
- **Prescription items are visible but gated by messaging.** Hiding them would misrepresent a real catalogue; instead every touchpoint (card, cart, checkout) repeats that a valid prescription and pharmacist verification are required.
- **Cash/card on delivery instead of online payment.** It matches how many local pharmacies actually operate and avoids collecting card details in a demo.
- **EGP pricing and Cairo-flavoured copy** keep the fictional store grounded in a specific, believable context rather than generic placeholder text.

## Project structure

```
pharmacy-website/
├── index.html        # Page structure: hero, catalogue, services, refill form, FAQ, footer, cart drawer
├── css/
│   └── style.css     # Full design system, responsive breakpoints, drawer/toast styles
├── js/
│   └── main.js       # Product data, search/filter/sort, cart, checkout, reminders, FAQ, nav
├── screenshot.png    # 1400×900 screenshot of the homepage
└── README.md         # This file
```

## Getting started

No build step, no dependencies, no server required.

```bash
git clone https://github.com/bgp0/pharmacy-website.git
cd pharmacy-website
```

Then either open `index.html` directly in a browser, or serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Usage guide

**Shopping:** Use the search box, category chips and sort dropdown to narrow the 24-product catalogue. Click **Add to cart** on any card — the header cart badge and the button label update immediately, and a toast confirms the addition.

**Cart:** Click **Cart** in the header to open the drawer. Adjust quantities with +/−, remove lines, and watch the free-delivery progress bar: home delivery is EGP 40, free at EGP 500+. Your cart is saved automatically and survives reloads.

**Checkout:** From the cart, choose **Go to checkout**, enter your name and phone, pick **Home delivery** (address required) or **In-store pickup**, choose cash or card on delivery/pickup, and place the order. You will see a confirmation with an order reference; the cart empties. If your order contains a prescription item, the checkout and confirmation both remind you that a pharmacist must verify a valid prescription first.

**Refill reminders:** In the refill section, enter your name, phone, product, frequency and first reminder date, then save. Saved reminders are listed beside the form and can be deleted at any time. They live only in your browser — this demo sends no messages.

## Roadmap

- Product detail view with pack options and related items.
- Prescription upload flow (with a real backend and pharmacist review queue).
- Stock/availability indicators and "notify me" for out-of-stock items.
- Order history page reading from stored orders, with reorder.
- Arabic (RTL) localisation.
- Admin panel for managing products, prices and orders.
- Real reminder delivery (SMS/WhatsApp) via a backend service.

## License

MIT — free to use, copy and adapt.

*CarePlus Pharmacy, its products, prices, staff and store details are entirely fictional and were created for demonstration purposes. This project does not provide medical advice; always consult a qualified doctor or pharmacist about your health.*
