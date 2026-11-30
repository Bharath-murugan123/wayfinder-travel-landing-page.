/* ==========================================================
   Wayfinder - script.js
   1. Data            6. Search form validation
   2. Render cards    7. Newsletter validation
   3. Navbar/menu     8. Modal
   4. Scroll effects  9. Category + offer buttons
   5. Filtering      10. Init
   ========================================================== */

"use strict";

/* ---------- 1. Data (edit this to change the content) ---------- */
const destinations = [
  { id: "kerala",   name: "Kerala",      place: "Kerala, India",     title: "God's Own Country",    text: "Backwaters, green hills and calm Ayurvedic retreats.",        price: 12999, region: "india",         tags: ["beach", "cultural"],  cls: "g-kerala",   icon: "fa-water" },
  { id: "goa",      name: "Goa",         place: "Goa, India",        title: "Sun, Sand and Sea",    text: "Golden beaches, lively nights and Portuguese heritage.",       price: 8999,  region: "india",         tags: ["beach"],              cls: "g-goa",      icon: "fa-umbrella-beach" },
  { id: "jaipur",   name: "Jaipur",      place: "Jaipur, India",     title: "The Pink City",        text: "Royal forts, palaces and busy Rajasthani bazaars.",            price: 9499,  region: "india",         tags: ["cultural"],           cls: "g-jaipur",   icon: "fa-landmark" },
  { id: "manali",   name: "Manali",      place: "Manali, India",     title: "Himalayan Haven",      text: "Snowy peaks, pine forests and adventure sports.",              price: 10999, region: "india",         tags: ["mountain"],           cls: "g-manali",   icon: "fa-mountain" },
  { id: "bali",     name: "Bali",        place: "Bali, Indonesia",   title: "Island of the Gods",   text: "Temples, rice terraces and tropical shores.",                  price: 24999, region: "international", tags: ["beach", "cultural"],  cls: "g-bali",     icon: "fa-leaf" },
  { id: "maldives", name: "Maldives",    place: "Maldives",          title: "Tropical Paradise",    text: "Overwater villas, turquoise lagoons and coral reefs.",         price: 45999, region: "international", tags: ["beach"],              cls: "g-maldives", icon: "fa-water" },
  { id: "paris",    name: "Paris",       place: "Paris, France",     title: "City of Light and Art",text: "River walks, famous museums and fine food.",                   price: 54999, region: "international", tags: ["cultural"],           cls: "g-paris",    icon: "fa-monument" },
  { id: "swiss",    name: "Switzerland", place: "Switzerland",       title: "Alpine Wonderland",    text: "Snowy Alps, clear lakes and scenic train rides.",              price: 62999, region: "international", tags: ["mountain"],           cls: "g-swiss",    icon: "fa-mountain-sun" }
];

const packages = [
  { name: "Kerala Backwater Escape", days: "4 Days / 3 Nights", rating: 4.8, reviews: 120, price: 12999, cls: "g-kerala",  icon: "fa-sailboat",  text: "Houseboat stay in Alleppey, Munnar tea gardens and local South Indian food." },
  { name: "Bali Tropical Getaway",   days: "5 Days / 4 Nights", rating: 4.9, reviews: 215, price: 24999, cls: "g-bali",    icon: "fa-leaf",      text: "Ubud art markets, cliffside temples and sunset beaches in Seminyak." },
  { name: "Kashmir Mountain Retreat",days: "6 Days / 5 Nights", rating: 5.0, reviews: 98,  price: 19999, cls: "g-kashmir", icon: "fa-snowflake", text: "Shikara rides on Dal Lake, Gulmarg gondola and snowy valleys." },
  { name: "Dubai City Experience",   days: "4 Days / 3 Nights", rating: 4.7, reviews: 180, price: 29999, cls: "g-dubai",   icon: "fa-city",      text: "Skyline views, a desert dune safari and modern shopping." }
];

/* ---------- Helpers ---------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const rupee = n => "₹" + n.toLocaleString("en-IN");

/** Create an element with class, text and optional children (no innerHTML, so it is injection-safe). */
function el(tag, className, text, children = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  children.forEach(c => node.appendChild(c));
  return node;
}
function icon(classes) { return el("i", classes); }

/** Five-star row for a rating like 4.5 */
function starRow(rating) {
  const wrap = el("div", "package-rating");
  const full = Math.floor(rating);
  for (let i = 0; i < full; i++) wrap.appendChild(icon("fa-solid fa-star"));
  if (rating - full >= 0.5) wrap.appendChild(icon("fa-solid fa-star-half-stroke"));
  return wrap;
}

/* ---------- 2. Render cards ---------- */
function renderDestinations() {
  const grid = $("#destinationsGrid");
  destinations.forEach(d => {
    const card = el("article", "destination-card reveal");
    card.dataset.region = d.region;
    card.dataset.tags = d.tags.join(",");
    card.dataset.search = (d.name + " " + d.place + " " + d.title).toLowerCase();

    const img = el("div", "card-img " + d.cls, "", [
      icon("fa-solid " + d.icon),
      el("span", "card-badge", d.region === "india" ? "India" : "International")
    ]);

    const btn = el("button", "btn btn-sm btn-outline", "Explore");
    btn.type = "button";
    btn.addEventListener("click", () =>
      openModal(d.name, d.title + " starts from " + rupee(d.price) + " per person. This is a demo, so no real booking happens.")
    );

    const price = el("span", "price", "From ");
    price.appendChild(el("strong", "", rupee(d.price)));

    const content = el("div", "card-content", "", [
      el("div", "card-location", "", [icon("fa-solid fa-location-dot"), document.createTextNode(" " + d.place)]),
      el("h3", "", d.title),
      el("p", "", d.text),
      el("div", "card-footer", "", [price, btn])
    ]);

    card.append(img, content);
    grid.appendChild(card);
  });
}

function renderPackages() {
  const grid = $("#packagesGrid");
  packages.forEach(p => {
    const card = el("article", "package-card reveal");

    const img = el("div", "card-img " + p.cls, "", [
      icon("fa-solid " + p.icon),
      el("span", "package-duration", "", [icon("fa-regular fa-clock"), document.createTextNode(" " + p.days)])
    ]);

    const rating = starRow(p.rating);
    rating.appendChild(el("span", "", "(" + p.rating.toFixed(1) + " / " + p.reviews + " reviews)"));

    const price = el("div", "package-price", rupee(p.price) + " ");
    price.appendChild(el("small", "", "/ person"));

    const details = el("button", "btn btn-outline", "View Details");
    const book = el("button", "btn btn-primary", "Book Now");
    details.type = book.type = "button";
    details.addEventListener("click", () => openModal(p.name, p.days + ". " + p.text));
    book.addEventListener("click", () => openModal("Book: " + p.name, "Booking is disabled in this demo. In a real site this would open a checkout form."));

    const content = el("div", "package-content", "", [
      rating,
      el("h3", "", p.name),
      el("p", "", p.text),
      price,
      el("div", "package-actions", "", [details, book])
    ]);

    card.append(img, content);
    grid.appendChild(card);
  });
}

/* ---------- 3. Navbar / mobile menu ---------- */
const header = $("#header");
const navbar = $("#navbar");
const hamburger = $("#hamburger");

function setMenu(open) {
  navbar.classList.toggle("open", open);
  hamburger.classList.toggle("open", open);
  header.classList.toggle("menu-open", open);
  hamburger.setAttribute("aria-expanded", String(open));
}
hamburger.addEventListener("click", () => setMenu(!navbar.classList.contains("open")));
$$(".nav-link").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") { setMenu(false); closeModal(); } });

/* ---------- 4. Scroll effects ---------- */
const backToTop = $("#backToTop");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 40);
  backToTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/** Highlight the nav link of the section currently in view. */
function setupActiveLinks() {
  const links = $$(".nav-link");
  const sections = links.map(l => $(l.getAttribute("href"))).filter(Boolean);
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => obs.observe(s));
}

/** Fade elements in as they enter the viewport. */
function setupReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("visible")); return; }
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); o.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(i => obs.observe(i));
}

/* ---------- 5. Filtering ---------- */
let activeRegion = "all";
let searchText = "";
let searchTag = "all";

function applyFilters() {
  let shown = 0;
  $$(".destination-card").forEach(card => {
    const okRegion = activeRegion === "all" || card.dataset.region === activeRegion;
    const okText   = !searchText || card.dataset.search.includes(searchText);
    const okTag    = searchTag === "all" || card.dataset.tags.split(",").includes(searchTag);
    const visible  = okRegion && okText && okTag;
    card.classList.toggle("hide", !visible);
    if (visible) shown++;
  });
  $("#destEmpty").hidden = shown !== 0;
}

$$(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeRegion = btn.dataset.filter;
    applyFilters();
  });
});

function setRegionButton(filter) {
  $$(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === filter));
  activeRegion = filter;
}

/* ---------- 6. Search form validation ---------- */
const searchForm = $("#searchForm");
const searchError = $("#searchError");
const dateInput = $("#searchDate");

// Block past dates in the picker (uses local date, not UTC)
(function setMinDate() {
  const t = new Date();
  const pad = n => String(n).padStart(2, "0");
  dateInput.min = t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate());
})();

searchForm.addEventListener("submit", e => {
  e.preventDefault();
  const dest = $("#searchDestination").value.trim();
  const date = dateInput.value;
  const travelers = $("#searchTravelers").value;
  const category = $("#searchCategory").value;

  if (dest.length < 2)  return showSearchError("Please enter a destination (at least 2 letters).");
  if (!/^[a-zA-Z\s,.'-]+$/.test(dest)) return showSearchError("Destination can only contain letters and spaces.");
  if (!date)            return showSearchError("Please choose a travel date.");
  if (date < dateInput.min) return showSearchError("Travel date cannot be in the past.");

  searchError.textContent = "";
  searchText = dest.toLowerCase();
  searchTag = category;
  setRegionButton("all");
  applyFilters();
  $("#destinations").scrollIntoView({ behavior: "smooth" });

  const visible = $$(".destination-card:not(.hide)").length;
  if (visible === 0) {
    $("#destEmpty").textContent = "No match for \"" + dest + "\". Try Goa, Bali or Kerala.";
  } else {
    openModal("Search ready", visible + " destination(s) found for " + travelers + " traveler(s) on " + date + ".");
  }
});

function showSearchError(msg) { searchError.textContent = msg; }
$$("#searchForm input, #searchForm select").forEach(f => f.addEventListener("input", () => { searchError.textContent = ""; }));

/* ---------- 7. Newsletter validation ---------- */
const newsletterForm = $("#newsletterForm");
const newsletterMsg = $("#newsletterMessage");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

newsletterForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  newsletterMsg.className = "newsletter-msg";

  if (!email) {
    newsletterMsg.textContent = "Please enter your email address.";
    newsletterMsg.classList.add("error");
  } else if (!EMAIL_RE.test(email)) {
    newsletterMsg.textContent = "That email does not look right. Try name@example.com.";
    newsletterMsg.classList.add("error");
  } else {
    newsletterMsg.textContent = "Thanks for subscribing! (Demo only, nothing was sent.)";
    newsletterMsg.classList.add("success");
    newsletterForm.reset();
  }
});

/* ---------- 8. Modal ---------- */
const modal = $("#modal");
let lastFocused = null;

function openModal(title, text) {
  lastFocused = document.activeElement;
  $("#modalTitle").textContent = title;
  $("#modalText").textContent = text;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  $("#modalActionBtn").focus();
}
function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (lastFocused) lastFocused.focus();
}
$("#modalClose").addEventListener("click", closeModal);
$("#modalActionBtn").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

$("#loginBtn").addEventListener("click", () => openModal("Login", "Login is disabled in this demo. A real site would show a sign-in form here."));
$("#bookNowBtn").addEventListener("click", () => $("#packages").scrollIntoView({ behavior: "smooth" }));

/* ---------- 9. Category + offer buttons ---------- */
const categoryToTag = {
  "Beach Escapes": "beach",
  "Mountain Adventures": "mountain",
  "Cultural Journeys": "cultural"
};

$$(".category-explore-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.category;
    const tag = categoryToTag[name];
    if (!tag) {
      openModal(name, "Wildlife trips are coming soon in this demo.");
      return;
    }
    searchText = "";
    searchTag = tag;
    setRegionButton("all");
    applyFilters();
    $("#destinations").scrollIntoView({ behavior: "smooth" });
  });
});

$("#exploreOffersBtn").addEventListener("click", () =>
  openModal("Seasonal offers", "20% off domestic and 15% off international packages. Demo only, no real discount code.")
);

/* ---------- 10. Init ---------- */
renderDestinations();
renderPackages();
setupActiveLinks();
setupReveal();
onScroll();
$("#year").textContent = new Date().getFullYear();
