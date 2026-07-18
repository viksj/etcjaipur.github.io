/* Editable sample menu data.
   IMPORTANT: These items are placeholders for layout only unless the owner verifies them.
   Do not add prices, veg markers, bestseller badges, or dietary labels unless verified. */
const MENU_ITEMS = [
  {
    name: "Signature Paneer Curry",
    category: "Indian",
    description: "Editable sample item for a rich vegetarian main course.",
    image: "assets/images/vegetarian-indian-dining-spread.png",
    placeholder: true
  },
  {
    name: "Tandoori Starter Platter",
    category: "Starters",
    description: "Editable sample item for sharing-style starters.",
    image: "assets/images/vegetarian-indian-dining-spread.png",
    placeholder: true
  },
  {
    name: "Cafe Iced Coffee",
    category: "Cafe",
    description: "Editable sample item for a chilled cafe beverage.",
    image: "assets/images/cafe-beverages-mocktails-dessert.png",
    placeholder: true
  },
  {
    name: "Fresh Mocktail",
    category: "Beverages",
    description: "Editable sample item for a non-alcoholic drink.",
    image: "assets/images/cafe-beverages-mocktails-dessert.png",
    placeholder: true
  },
  {
    name: "Crispy Snack Bowl",
    category: "Snacks",
    description: "Editable sample item for a quick cafe-style bite.",
    image: "assets/images/vegetarian-indian-dining-spread.png",
    placeholder: true
  },
  {
    name: "Chocolate Dessert Plate",
    category: "Desserts",
    description: "Editable sample item for a sweet finish.",
    image: "assets/images/cafe-beverages-mocktails-dessert.png",
    placeholder: true
  }
];

function renderMenu(targetSelector, limit) {
  const target = document.querySelector(targetSelector);
  if (!target) return;
  const items = typeof limit === "number" ? MENU_ITEMS.slice(0, limit) : MENU_ITEMS;
  target.innerHTML = items
    .map(
      (item) => `
      <article class="menu-card" data-category="${escapeHtml(item.category)}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} plated for restaurant guests" width="640" height="430" loading="lazy">
        <div>
          <span class="eyebrow">${escapeHtml(item.category)}</span>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.description)}</p>
          ${item.placeholder ? '<span class="pill">Sample - verify before publishing</span>' : ""}
        </div>
      </article>`
    )
    .join("");
}

function initMenuPage() {
  const grid = document.querySelector("[data-menu-grid]");
  if (!grid) return;

  const filters = document.querySelector("[data-menu-filters]");
  const search = document.querySelector("[data-menu-search]");
  const empty = document.querySelector("[data-menu-empty]");
  let activeCategory = "All";

  const categories = ["All", ...new Set(MENU_ITEMS.map((item) => item.category))];
  filters.innerHTML = categories
    .map((category, index) => `<button class="chip ${index === 0 ? "is-active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`)
    .join("");

  function update() {
    const term = (search.value || "").trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="menu-card">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} sample menu image" width="640" height="430" loading="lazy">
          <div>
            <span class="eyebrow">${escapeHtml(item.category)}</span>
            <h2>${escapeHtml(item.name)}</h2>
            <p>${escapeHtml(item.description)}</p>
            <span class="pill">Editable sample item</span>
          </div>
        </article>`
      )
      .join("");
    empty.hidden = filtered.length > 0;
  }

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    filters.querySelectorAll("button").forEach((btn) => btn.classList.toggle("is-active", btn === button));
    update();
  });
  search.addEventListener("input", update);
  update();
}
