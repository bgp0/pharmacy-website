"use strict";

/* CarePlus Pharmacy — fictional demo.
   All data below is invented sample data. No medical advice is given.
   State lives in memory + localStorage; there is no backend. */

const DELIVERY_FEE = 40;          // EGP
const FREE_DELIVERY_THRESHOLD = 500; // EGP subtotal
const STORAGE_KEYS = {
  cart: "careplus_cart_v1",
  orders: "careplus_orders_v1",
  reminders: "careplus_reminders_v1"
};

const CATEGORIES = [
  "All products",
  "Vitamins & Supplements",
  "Pain Relief",
  "Skincare",
  "Baby Care",
  "First Aid",
  "Personal Care"
];

/* Gradient + icon key per category (inline SVG icons, no external images). */
const CATEGORY_STYLE = {
  "Vitamins & Supplements": { gradient: "linear-gradient(135deg,#f59e0b,#d97706)", icon: "sun" },
  "Pain Relief":            { gradient: "linear-gradient(135deg,#0e8574,#0a4a42)", icon: "pill" },
  "Skincare":               { gradient: "linear-gradient(135deg,#ec4899,#be185d)", icon: "droplet" },
  "Baby Care":              { gradient: "linear-gradient(135deg,#38bdf8,#0369a1)", icon: "baby" },
  "First Aid":              { gradient: "linear-gradient(135deg,#ef4444,#991b1b)", icon: "cross" },
  "Personal Care":          { gradient: "linear-gradient(135deg,#8b5cf6,#5b21b6)", icon: "sparkle" }
};

const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/>',
  droplet: '<path d="M12 2.7s6.5 7 6.5 11.3a6.5 6.5 0 1 1-13 0C5.5 9.7 12 2.7 12 2.7z"/>',
  baby: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0"/>',
  cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>'
};

/* 24 fictional products — 4 per category. badge: "bestseller" | "new" | "rx" | null */
const PRODUCTS = [
  // Vitamins & Supplements
  { id: "vit-d3", name: "Vitamin D3 1000 IU", category: "Vitamins & Supplements", description: "Daily vitamin D3 softgels to support your routine, easy to swallow.", price: 285, pack: "60 softgels", badge: "bestseller" },
  { id: "omega-3", name: "Omega-3 Fish Oil 1000 mg", category: "Vitamins & Supplements", description: "Omega-3 EPA/DHA softgels, lemon-flavoured to reduce fishy aftertaste.", price: 420, pack: "90 softgels", badge: null },
  { id: "magnesium", name: "Magnesium Glycinate 200 mg", category: "Vitamins & Supplements", description: "Gentle, highly absorbable magnesium in a two-capsule evening serving.", price: 395, pack: "60 capsules", badge: "new" },
  { id: "b12-injection", name: "Vitamin B12 Injection Ampoules", category: "Vitamins & Supplements", description: "Prescription-only B12 ampoules. Dispensed only against a valid prescription.", price: 180, pack: "5 ampoules", badge: "rx" },
  // Pain Relief
  { id: "paracetamol", name: "Paracetamol 500 mg", category: "Pain Relief", description: "Everyday pain and fever relief tablets for the family medicine cabinet.", price: 45, pack: "24 tablets", badge: "bestseller" },
  { id: "ibuprofen", name: "Ibuprofen 400 mg", category: "Pain Relief", description: "Anti-inflammatory pain relief tablets. Always read the leaflet first.", price: 68, pack: "20 tablets", badge: null },
  { id: "diclofenac", name: "Diclofenac 50 mg Tablets", category: "Pain Relief", description: "Prescription-only anti-inflammatory tablets. Valid prescription required.", price: 95, pack: "20 tablets", badge: "rx" },
  { id: "cold-flu", name: "Cold & Flu Relief Sachets", category: "Pain Relief", description: "Hot lemon drink sachets for cold and flu symptoms.", price: 120, pack: "10 sachets", badge: null },
  // Skincare
  { id: "moisturiser", name: "Hydrating Face Moisturiser", category: "Skincare", description: "Fragrance-free daily moisturiser with ceramides for dry, sensitive skin.", price: 260, pack: "150 ml", badge: "bestseller" },
  { id: "sunscreen", name: "Sunscreen SPF 50+ Gel", category: "Skincare", description: "Lightweight, non-greasy sun protection gel for face and body.", price: 310, pack: "100 ml", badge: null },
  { id: "vitamin-c-serum", name: "Vitamin C Brightening Serum", category: "Skincare", description: "15% vitamin C serum for a more even-looking, radiant tone.", price: 475, pack: "30 ml", badge: "new" },
  { id: "tretinoin", name: "Tretinoin 0.05% Cream", category: "Skincare", description: "Prescription-only retinoid cream. Valid prescription required.", price: 150, pack: "20 g tube", badge: "rx" },
  // Baby Care
  { id: "diapers", name: "Baby Diapers — Size 3", category: "Baby Care", description: "Soft, breathable diapers with wetness indicator for 6–11 kg babies.", price: 380, pack: "40 diapers", badge: "bestseller" },
  { id: "baby-wipes", name: "Sensitive Baby Wipes", category: "Baby Care", description: "Alcohol-free, pH-balanced wipes for delicate newborn skin.", price: 85, pack: "72 wipes", badge: null },
  { id: "baby-lotion", name: "Gentle Baby Lotion", category: "Baby Care", description: "Hypoallergenic moisturising lotion with oat extract, from day one.", price: 140, pack: "200 ml", badge: null },
  { id: "nappy-cream", name: "Nappy Rash Barrier Cream", category: "Baby Care", description: "Zinc-oxide barrier cream that protects against nappy rash.", price: 110, pack: "75 g tube", badge: "new" },
  // First Aid
  { id: "bandages", name: "Adhesive Bandages Assorted", category: "First Aid", description: "Water-resistant assorted bandages for cuts and scrapes at home.", price: 60, pack: "100 pieces", badge: null },
  { id: "antiseptic", name: "Antiseptic Solution", category: "First Aid", description: "First-aid antiseptic liquid for cleaning minor wounds.", price: 75, pack: "250 ml", badge: null },
  { id: "thermometer", name: "Digital Thermometer", category: "First Aid", description: "Fast 10-second reading with fever alarm and memory recall.", price: 230, pack: "1 device", badge: "bestseller" },
  { id: "gauze", name: "Sterile Gauze Pads", category: "First Aid", description: "Individually wrapped sterile gauze pads for wound dressing.", price: 55, pack: "25 pads", badge: null },
  // Personal Care
  { id: "mouthwash", name: "Antibacterial Mouthwash", category: "Personal Care", description: "Alcohol-free mouthwash for fresh breath and gum care.", price: 95, pack: "500 ml", badge: null },
  { id: "hand-sanitiser", name: "Hand Sanitiser Gel 70%", category: "Personal Care", description: "Quick-drying sanitiser gel with aloe vera, pocket size.", price: 40, pack: "100 ml", badge: null },
  { id: "shampoo", name: "Anti-Dandruff Shampoo", category: "Personal Care", description: "Dermatologist-formulated shampoo for visible dandruff control.", price: 165, pack: "300 ml", badge: "new" },
  { id: "toothbrush", name: "Soft-Bristle Toothbrush Twin Pack", category: "Personal Care", description: "Two soft-bristle toothbrushes with tongue cleaner backs.", price: 70, pack: "2 brushes", badge: null }
];

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const money = (n) => "EGP " + n.toLocaleString("en-EG");
const productById = (id) => PRODUCTS.find((p) => p.id === id);

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* storage unavailable */ }
}
function initials(name) {
  return name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
function iconSvg(key, size) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[key]}</svg>`;
}
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

let toastTimer = null;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

/* ---------- catalogue state ---------- */
const state = {
  search: "",
  category: "All products",
  sort: "featured",
  cart: loadJSON(STORAGE_KEYS.cart, {}) // { productId: quantity }
};
// Drop any stale ids that no longer exist in the catalogue.
Object.keys(state.cart).forEach((id) => { if (!productById(id)) delete state.cart[id]; });

function visibleProducts() {
  const query = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const inCategory = state.category === "All products" || p.category === state.category;
    const matches = !query || (p.name + " " + p.category + " " + p.description).toLowerCase().includes(query);
    return inCategory && matches;
  });
  switch (state.sort) {
    case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
    case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
    case "name-asc": list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
    case "name-desc": list = [...list].sort((a, b) => b.name.localeCompare(a.name)); break;
    default: break; // featured = catalogue order
  }
  return list;
}

function badgeHtml(product) {
  if (product.badge === "rx") return '<span class="badge badge-rx">Rx · Prescription required</span>';
  if (product.badge === "new") return '<span class="badge badge-new">New</span>';
  if (product.badge === "bestseller") return '<span class="badge">Bestseller</span>';
  return "";
}

function renderChips() {
  $("chipRow").innerHTML = CATEGORIES.map((cat) =>
    `<button type="button" class="chip" data-category="${escapeHtml(cat)}" aria-pressed="${state.category === cat}">${escapeHtml(cat)}</button>`
  ).join("");
}

function renderProducts() {
  const list = visibleProducts();
  $("resultCount").textContent = list.length === PRODUCTS.length
    ? `Showing all ${list.length} products`
    : `Showing ${list.length} of ${PRODUCTS.length} products`;
  $("emptyState").hidden = list.length > 0;
  $("productGrid").innerHTML = list.map((p) => {
    const style = CATEGORY_STYLE[p.category];
    const inCart = state.cart[p.id] || 0;
    return `
    <article class="product-card">
      <div class="product-visual" style="background:${style.gradient}">
        ${badgeHtml(p)}
        <span class="visual-icon">${iconSvg(style.icon, 52)}</span>
        <span class="visual-initials" aria-hidden="true">${initials(p.name)}</span>
      </div>
      <div class="product-body">
        <p class="product-category">${escapeHtml(p.category)}</p>
        <h3 class="product-name">${escapeHtml(p.name)}</h3>
        <p class="product-desc">${escapeHtml(p.description)}</p>
        <div class="product-meta">
          <span class="product-price">${money(p.price)}</span>
          <span class="product-pack">${escapeHtml(p.pack)}</span>
        </div>
        <button type="button" class="add-button" data-add="${p.id}" aria-label="Add ${escapeHtml(p.name)} to cart">
          ${inCart ? `Add another · ${inCart} in cart` : "Add to cart"}
        </button>
      </div>
    </article>`;
  }).join("");
}

/* ---------- cart ---------- */
function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, qty]) => ({ product: productById(id), qty }))
    .filter((e) => e.product && e.qty > 0);
}
function cartCount() { return cartEntries().reduce((sum, e) => sum + e.qty, 0); }
function cartSubtotal() { return cartEntries().reduce((sum, e) => sum + e.product.price * e.qty, 0); }
function deliveryFee(fulfilment, subtotal) {
  if (fulfilment === "pickup" || subtotal === 0) return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}
function persistCart() { saveJSON(STORAGE_KEYS.cart, state.cart); }

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  persistCart();
  renderCart();
  renderProducts();
  showToast(`${productById(id).name} added to cart`);
}
function setQuantity(id, qty) {
  if (qty <= 0) delete state.cart[id];
  else state.cart[id] = qty;
  persistCart();
  renderCart();
  renderProducts();
}

function renderCart() {
  const entries = cartEntries();
  const count = cartCount();
  const subtotal = cartSubtotal();
  const countEl = $("cartCount");
  countEl.textContent = count;
  countEl.setAttribute("aria-label", `${count} item${count === 1 ? "" : "s"} in cart`);

  $("cartEmpty").hidden = entries.length > 0;
  $("cartItems").innerHTML = entries.map(({ product: p, qty }) => {
    const style = CATEGORY_STYLE[p.category];
    return `
    <li class="cart-item">
      <span class="cart-thumb" style="background:${style.gradient}">${iconSvg(style.icon, 26)}</span>
      <div class="cart-item-main">
        <p class="cart-item-name">${escapeHtml(p.name)}${p.badge === "rx" ? ' <span class="rx-inline">Rx</span>' : ""}</p>
        <p class="cart-item-meta">${money(p.price)} · ${escapeHtml(p.pack)}</p>
        <span class="qty-controls">
          <button type="button" data-dec="${p.id}" aria-label="Decrease quantity of ${escapeHtml(p.name)}">−</button>
          <span class="qty-value" aria-label="Quantity">${qty}</span>
          <button type="button" data-inc="${p.id}" aria-label="Increase quantity of ${escapeHtml(p.name)}">+</button>
        </span>
      </div>
      <div class="cart-item-side">
        <span class="cart-line-total">${money(p.price * qty)}</span>
        <button type="button" class="remove-item" data-remove="${p.id}" aria-label="Remove ${escapeHtml(p.name)} from cart">Remove</button>
      </div>
    </li>`;
  }).join("");

  const fee = deliveryFee("delivery", subtotal);
  $("summarySubtotal").textContent = money(subtotal);
  $("summaryDelivery").textContent = subtotal === 0 ? "—" : (fee === 0 ? "Free" : money(fee));
  $("summaryTotal").textContent = money(subtotal + fee);
  $("goCheckout").disabled = entries.length === 0;

  // Free-delivery progress
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
  $("freeDeliveryText").innerHTML = subtotal === 0
    ? `Free home delivery on orders over <strong>${money(FREE_DELIVERY_THRESHOLD)}</strong>.`
    : remaining > 0
      ? `Add <strong>${money(remaining)}</strong> more for free home delivery.`
      : "<strong>You’ve unlocked free home delivery.</strong>";
  $("freeDeliveryFill").style.width = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100) + "%";

  renderCheckoutTotals();
}

/* ---------- drawer ---------- */
let lastFocused = null;
function showView(viewId) {
  ["cartView", "checkoutView", "confirmationView"].forEach((id) => { $(id).hidden = id !== viewId; });
  $("cartTitle").textContent = viewId === "checkoutView" ? "Checkout" : viewId === "confirmationView" ? "Order confirmed" : "Your cart";
}
function openDrawer(viewId) {
  lastFocused = document.activeElement;
  $("drawerBackdrop").hidden = false;
  $("cartDrawer").hidden = false;
  document.body.style.overflow = "hidden";
  showView(viewId || "cartView");
  $("closeDrawer").focus();
}
function closeDrawer() {
  $("drawerBackdrop").hidden = true;
  $("cartDrawer").hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

/* ---------- checkout ---------- */
function selectedRadio(name) {
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : "";
}
function renderCheckoutTotals() {
  const subtotal = cartSubtotal();
  const fulfilment = selectedRadio("fulfilment") || "delivery";
  const fee = deliveryFee(fulfilment, subtotal);
  $("coSubtotal").textContent = money(subtotal);
  $("coDelivery").textContent = fee === 0 ? "Free" : money(fee);
  $("coTotal").textContent = money(subtotal + fee);
  $("addressField").hidden = fulfilment === "pickup";
  $("rxCheckoutNote").hidden = !cartEntries().some((e) => e.product.badge === "rx");
}

function setFieldError(inputId, errorId, invalid) {
  $(errorId).hidden = !invalid;
  $(inputId).setAttribute("aria-invalid", invalid ? "true" : "false");
  return !invalid;
}
function validPhone(value) {
  return value.replace(/[^\d]/g, "").length >= 8;
}
function generateOrderReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `CP-${stamp}-${random}`;
}

function handleCheckout(event) {
  event.preventDefault();
  const fulfilment = selectedRadio("fulfilment");
  const name = $("coName").value.trim();
  const phone = $("coPhone").value.trim();
  const address = $("coAddress").value.trim();

  let ok = true;
  ok = setFieldError("coName", "coNameError", name.length < 2) && ok;
  ok = setFieldError("coPhone", "coPhoneError", !validPhone(phone)) && ok;
  ok = setFieldError("coAddress", "coAddressError", fulfilment === "delivery" && address.length < 8) && ok;
  if (!ok) {
    const firstInvalid = document.querySelector('#checkoutForm [aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  if (cartEntries().length === 0) { showToast("Your cart is empty"); return; }

  const subtotal = cartSubtotal();
  const fee = deliveryFee(fulfilment, subtotal);
  const order = {
    reference: generateOrderReference(),
    placedAt: new Date().toISOString(),
    customer: { name, phone },
    fulfilment,
    address: fulfilment === "delivery" ? address : null,
    payment: selectedRadio("payment"),
    items: cartEntries().map(({ product, qty }) => ({ id: product.id, name: product.name, price: product.price, qty, prescription: product.badge === "rx" })),
    subtotal,
    deliveryFee: fee,
    total: subtotal + fee
  };
  const orders = loadJSON(STORAGE_KEYS.orders, []);
  orders.push(order);
  saveJSON(STORAGE_KEYS.orders, orders);

  state.cart = {};
  persistCart();
  renderCart();
  renderProducts();
  event.target.reset();
  renderCheckoutTotals();

  $("confirmationText").innerHTML =
    `Thank you, <strong>${escapeHtml(name)}</strong>. Your demo order <strong>${order.reference}</strong> is ` +
    (fulfilment === "delivery"
      ? `being prepared for home delivery to ${escapeHtml(address)}.`
      : "being prepared for in-store pickup — quote your reference at the counter.") +
    (order.items.some((i) => i.prescription)
      ? " It includes a prescription item, so a pharmacist must verify a valid prescription before dispensing."
      : "") +
    " No real order was sent and no payment was taken.";
  $("confirmationSummary").innerHTML = `
    <div><dt>Order reference</dt><dd>${order.reference}</dd></div>
    <div><dt>Items</dt><dd>${order.items.reduce((s, i) => s + i.qty, 0)}</dd></div>
    <div><dt>Payment</dt><dd>${order.payment === "card" ? "Card" : "Cash"} on ${fulfilment === "delivery" ? "delivery" : "pickup"}</dd></div>
    <div class="summary-total"><dt>Total</dt><dd>${money(order.total)}</dd></div>`;
  showView("confirmationView");
}

/* ---------- refill reminders ---------- */
function renderReminders() {
  const reminders = loadJSON(STORAGE_KEYS.reminders, []);
  $("reminderEmpty").hidden = reminders.length > 0;
  $("reminderList").innerHTML = reminders.map((r, i) => `
    <li class="reminder-item">
      <div>
        <strong>${escapeHtml(r.product)}</strong>
        <span>Every ${escapeHtml(r.frequency)} · first reminder ${escapeHtml(r.date)} · for ${escapeHtml(r.name)}</span>
      </div>
      <button type="button" class="reminder-delete" data-delete-reminder="${i}" aria-label="Delete reminder for ${escapeHtml(r.product)}">Delete</button>
    </li>`).join("");
}

function handleRefill(event) {
  event.preventDefault();
  const name = $("refillName").value.trim();
  const phone = $("refillPhone").value.trim();
  const product = $("refillProduct").value;
  const frequency = $("refillFrequency").value;
  const date = $("refillDate").value;

  let ok = true;
  ok = setFieldError("refillName", "refillNameError", name.length < 2) && ok;
  ok = setFieldError("refillPhone", "refillPhoneError", !validPhone(phone)) && ok;
  ok = setFieldError("refillProduct", "refillProductError", !product) && ok;
  ok = setFieldError("refillDate", "refillDateError", !date) && ok;
  if (!ok) return;

  const reminders = loadJSON(STORAGE_KEYS.reminders, []);
  reminders.push({ name, phone, product, frequency, date, createdAt: new Date().toISOString() });
  saveJSON(STORAGE_KEYS.reminders, reminders);
  renderReminders();
  event.target.reset();
  $("refillFrequency").value = "30 days";
  const success = $("refillSuccess");
  success.textContent = `Reminder saved: we’ll nudge ${name} about ${product} every ${frequency}, starting ${date}. (Demo — stored on this device only, no message is sent.)`;
  success.hidden = false;
}

/* ---------- FAQ + nav ---------- */
function initFaq() {
  document.querySelectorAll(".faq-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.closest(".faq-item").querySelector(".faq-panel");
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });
}
function initNav() {
  const toggle = $("navToggle");
  const nav = $("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

/* ---------- wiring ---------- */
function init() {
  $("year").textContent = new Date().getFullYear();
  renderChips();
  renderProducts();
  renderCart();
  renderReminders();
  initFaq();
  initNav();

  // Refill product dropdown: catalogue items + a free-text style "Other" option.
  $("refillProduct").innerHTML =
    '<option value="">Choose a product…</option>' +
    PRODUCTS.map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)} (${escapeHtml(p.category)})</option>`).join("") +
    '<option value="Other regular item">Other regular item</option>';
  const today = new Date();
  $("refillDate").min = today.toISOString().slice(0, 10);

  $("searchInput").addEventListener("input", (e) => { state.search = e.target.value; renderProducts(); });
  $("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderProducts(); });
  $("chipRow").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-category]");
    if (!chip) return;
    state.category = chip.dataset.category;
    renderChips();
    renderProducts();
  });
  $("clearFilters").addEventListener("click", () => {
    state.search = "";
    state.category = "All products";
    state.sort = "featured";
    $("searchInput").value = "";
    $("sortSelect").value = "featured";
    renderChips();
    renderProducts();
  });
  $("productGrid").addEventListener("click", (e) => {
    const button = e.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });

  $("cartButton").addEventListener("click", () => openDrawer("cartView"));
  $("closeDrawer").addEventListener("click", closeDrawer);
  $("drawerBackdrop").addEventListener("click", closeDrawer);
  $("continueShopping").addEventListener("click", closeDrawer);
  $("goCheckout").addEventListener("click", () => { renderCheckoutTotals(); showView("checkoutView"); $("coName").focus(); });
  $("backToCart").addEventListener("click", () => showView("cartView"));
  $("confirmationClose").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("cartDrawer").hidden) closeDrawer();
  });

  $("cartItems").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const remove = e.target.closest("[data-remove]");
    if (inc) setQuantity(inc.dataset.inc, (state.cart[inc.dataset.inc] || 0) + 1);
    if (dec) setQuantity(dec.dataset.dec, (state.cart[dec.dataset.dec] || 0) - 1);
    if (remove) setQuantity(remove.dataset.remove, 0);
  });

  document.querySelectorAll('input[name="fulfilment"]').forEach((radio) =>
    radio.addEventListener("change", renderCheckoutTotals));
  $("checkoutForm").addEventListener("submit", handleCheckout);
  $("refillForm").addEventListener("submit", handleRefill);
  $("reminderList").addEventListener("click", (e) => {
    const button = e.target.closest("[data-delete-reminder]");
    if (!button) return;
    const reminders = loadJSON(STORAGE_KEYS.reminders, []);
    reminders.splice(Number(button.dataset.deleteReminder), 1);
    saveJSON(STORAGE_KEYS.reminders, reminders);
    renderReminders();
    showToast("Reminder deleted");
  });
}

document.addEventListener("DOMContentLoaded", init);
