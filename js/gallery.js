const GALLERY_ITEMS = [
  {
    src: "assets/images/etc-rooftop-evening-hero.png",
    category: "Ambience",
    caption: "Generated rooftop-style evening ambience image for ETC's visual direction.",
    alt: "Warm evening rooftop restaurant ambience with tables and Jaipur-inspired lighting"
  },
  {
    src: "assets/images/vegetarian-indian-dining-spread.png",
    category: "Food",
    caption: "Generated vegetarian dining spread image. Replace with original restaurant photography when available.",
    alt: "Vegetarian Indian dining spread with curry, rice, naan and snacks"
  },
  {
    src: "assets/images/cafe-beverages-mocktails-dessert.png",
    category: "Beverages",
    caption: "Generated cafe beverages and dessert image. Replace with verified ETC photography when available.",
    alt: "Cafe beverages, mocktails and dessert on a warm restaurant table"
  },
  {
    src: "assets/images/warm-restaurant-cafe-seating.png",
    category: "Interior",
    caption: "Generated warm restaurant seating image for ambience preview.",
    alt: "Warm restaurant cafe seating with copper lights and plants"
  },
  {
    src: "assets/images/vegetarian-indian-dining-spread.png",
    category: "Food",
    caption: "Food presentation concept for the editable gallery.",
    alt: "Plated vegetarian snacks and Indian dishes"
  },
  {
    src: "assets/images/cafe-beverages-mocktails-dessert.png",
    category: "Cafe",
    caption: "Cafe beverage concept for the editable gallery.",
    alt: "Iced coffee, chai, mocktails and cake"
  }
];

function renderGallery(targetSelector, limit) {
  const target = document.querySelector(targetSelector);
  if (!target) return;
  const items = typeof limit === "number" ? GALLERY_ITEMS.slice(0, limit) : GALLERY_ITEMS;
  target.innerHTML = items
    .map(
      (item, index) => `
      <button class="gallery-item" type="button" data-gallery-index="${index}" data-category="${escapeHtml(item.category)}">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" width="760" height="520" loading="lazy">
        <span>${escapeHtml(item.category)}</span>
      </button>`
    )
    .join("");
}

function initGalleryPage() {
  const grid = document.querySelector("[data-gallery-grid]");
  if (!grid) return;
  renderGallery("[data-gallery-grid]");
  const filters = document.querySelector("[data-gallery-filters]");
  const categories = ["All", ...new Set(GALLERY_ITEMS.map((item) => item.category))];
  if (filters) {
    filters.innerHTML = categories
      .map((category, index) => `<button class="chip ${index === 0 ? "is-active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`)
      .join("");
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-category]");
      if (!button) return;
      const active = button.dataset.category;
      filters.querySelectorAll("button").forEach((btn) => btn.classList.toggle("is-active", btn === button));
      grid.querySelectorAll(".gallery-item").forEach((item) => {
        item.hidden = active !== "All" && item.dataset.category !== active;
      });
    });
  }
}
