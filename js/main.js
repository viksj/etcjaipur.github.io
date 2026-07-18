function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function initBusinessText() {
  document.querySelectorAll("[data-business-name]").forEach((el) => (el.textContent = BUSINESS.name));
  document.querySelectorAll("[data-phone-display]").forEach((el) => (el.textContent = BUSINESS.phoneDisplay));
  document.querySelectorAll("[data-address]").forEach((el) => (el.textContent = BUSINESS.address));
  document.querySelectorAll("[data-rating]").forEach((el) => (el.textContent = BUSINESS.rating.toFixed(1)));
  document.querySelectorAll("[data-review-count]").forEach((el) => (el.textContent = BUSINESS.reviewCount));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  document.querySelectorAll("[data-call-link]").forEach((el) => (el.href = `tel:${BUSINESS.phoneLink}`));
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => (el.href = `https://wa.me/${BUSINESS.whatsappNumber}`));
  document.querySelectorAll("[data-directions-link]").forEach((el) => (el.href = BUSINESS.googleBusinessUrl));
  document.querySelectorAll("[data-google-link]").forEach((el) => (el.href = BUSINESS.googleBusinessUrl));
  document.querySelectorAll("[data-map-embed]").forEach((el) => (el.src = BUSINESS.mapEmbedUrl));
}

function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  const progress = document.querySelector("[data-scroll-progress]");
  const path = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) link.setAttribute("aria-current", "page");
  });

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 16);
      if (progress) {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
      }
    },
    { passive: true }
  );
}

function initLightbox() {
  const modal = document.querySelector("[data-lightbox]");
  if (!modal) return;
  const image = modal.querySelector("[data-lightbox-image]");
  const caption = modal.querySelector("[data-lightbox-caption]");
  const close = modal.querySelector("[data-lightbox-close]");
  const prev = modal.querySelector("[data-lightbox-prev]");
  const next = modal.querySelector("[data-lightbox-next]");
  let index = 0;
  let previousFocus = null;

  function openAt(nextIndex) {
    index = nextIndex;
    const item = GALLERY_ITEMS[index];
    previousFocus = document.activeElement;
    image.src = item.src;
    image.alt = item.alt;
    caption.textContent = item.caption;
    modal.showModal();
    close.focus();
  }
  function move(step) {
    index = (index + step + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[index];
    image.src = item.src;
    image.alt = item.alt;
    caption.textContent = item.caption;
  }
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-gallery-index]");
    if (trigger) openAt(Number(trigger.dataset.galleryIndex));
  });
  close.addEventListener("click", () => modal.close());
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  modal.addEventListener("close", () => previousFocus && previousFocus.focus());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
  document.addEventListener("keydown", (event) => {
    if (!modal.open) return;
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
}

function initCopyAddress() {
  document.querySelectorAll("[data-copy-address]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(BUSINESS.address);
        button.textContent = "Address copied";
        setTimeout(() => (button.textContent = "Copy Address"), 1800);
      } catch {
        button.textContent = "Copy unavailable";
      }
    });
  });
}

function initBackToTop() {
  const button = document.querySelector("[data-back-to-top]");
  if (!button) return;
  window.addEventListener("scroll", () => button.classList.toggle("is-visible", window.scrollY > 600), { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function injectSchema() {
  const pageTitle = document.title;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${BUSINESS.siteUrl}/#restaurant`,
        name: BUSINESS.name,
        url: BUSINESS.siteUrl,
        telephone: BUSINESS.phoneDisplay,
        image: `${BUSINESS.siteUrl}/assets/images/etc-rooftop-evening-hero.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "B-75, Arya Nagar Road, Dadi Ka Phatak Extension, Murlipura",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          postalCode: "302039",
          addressCountry: "IN"
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating,
          reviewCount: BUSINESS.reviewCount
        }
      },
      {
        "@type": "WebSite",
        "@id": `${BUSINESS.siteUrl}/#website`,
        name: BUSINESS.name,
        url: BUSINESS.siteUrl
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BUSINESS.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: pageTitle.replace(` | ${BUSINESS.name}`, ""), item: location.href }
        ]
      }
    ]
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

document.addEventListener("DOMContentLoaded", () => {
  initBusinessText();
  initNavigation();
  renderMenu("[data-featured-menu]", 3);
  renderGallery("[data-gallery-preview]", 4);
  renderReviewSummary("[data-review-summary]");
  initMenuPage();
  initGalleryPage();
  initLightbox();
  initEnquiryForm();
  initCopyAddress();
  initBackToTop();
  injectSchema();
});
