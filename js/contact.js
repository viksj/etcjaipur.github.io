function initEnquiryForm() {
  const form = document.querySelector("[data-enquiry-form]");
  if (!form) return;
  const dateInput = form.querySelector("#preferred-date");
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  function setError(field, message) {
    const error = form.querySelector(`[data-error-for="${field.id}"]`);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message || "";
  }

  function validate() {
    let ok = true;
    const required = form.querySelectorAll("[required]");
    required.forEach((field) => {
      const value = field.type === "checkbox" ? field.checked : field.value.trim();
      if (!value) {
        setError(field, "This field is required.");
        ok = false;
      } else {
        setError(field, "");
      }
    });

    const phone = form.querySelector("#phone");
    const phoneValue = phone.value.replace(/\s+/g, "");
    if (phoneValue && !/^(\+91|91)?[6-9]\d{9}$/.test(phoneValue)) {
      setError(phone, "Enter a valid Indian mobile number.");
      ok = false;
    }

    if (dateInput && dateInput.value) {
      const selected = new Date(`${dateInput.value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        setError(dateInput, "Choose today or a future date.");
        ok = false;
      }
    }
    return ok;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) return;
    const data = new FormData(form);
    const message = [
      `Table enquiry for ${BUSINESS.name}`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Guests: ${data.get("guests")}`,
      `Date: ${data.get("preferred-date")}`,
      `Time: ${data.get("preferred-time")}`,
      `Occasion: ${data.get("occasion") || "Not specified"}`,
      `Message: ${data.get("message") || "Not specified"}`,
      "Note: This is an enquiry. Booking is confirmed only after the restaurant responds."
    ].join("\n");
    window.open(`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}
