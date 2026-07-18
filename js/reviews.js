function renderReviewSummary(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  target.innerHTML = `
    <div class="rating-card">
      <span class="rating-number">${BUSINESS.rating.toFixed(1)}</span>
      <span class="stars" aria-label="${BUSINESS.rating.toFixed(1)} out of 5 stars">★★★★★</span>
      <p>Based on ${BUSINESS.reviewCount} Google reviews supplied by the owner.</p>
      <small>Review count may change over time. Please check the live Google Business Profile for the latest reviews.</small>
    </div>`;
}
