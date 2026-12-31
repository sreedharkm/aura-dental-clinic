const cfg = window.AURA_CONFIG || {};
const phoneDisplay = document.getElementById("phone-display");
const addressDisplay = document.getElementById("address-display");
const hoursDisplay = document.getElementById("hours-display");
if (cfg.displayPhone && phoneDisplay) phoneDisplay.textContent = cfg.displayPhone;
if (cfg.address && addressDisplay) addressDisplay.textContent = cfg.address;
if (cfg.hours && hoursDisplay) hoursDisplay.textContent = cfg.hours;
const wa = document.getElementById("whatsapp-link");
if (cfg.whatsappNumber && /^\d{8,15}$/.test(cfg.whatsappNumber)) {
  wa.href = "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent("Hello Aura Aesthetic Dental Clinic, I would like to enquire about an appointment.");
  wa.target = "_blank"; wa.rel = "noopener";
} else {
  wa.addEventListener("click", e => { e.preventDefault(); alert("Please add the clinic WhatsApp number in config.js before publishing."); });
}
const map = document.getElementById("map-link");
if (cfg.mapsUrl) { map.href = cfg.mapsUrl; map.target = "_blank"; map.rel = "noopener"; }
else { map.addEventListener("click", e => { e.preventDefault(); alert("Please add the clinic Google Maps link in config.js before publishing."); }); }
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));


// Accessible horizontal testimonial carousel controls.
const testimonialTrack = document.getElementById("testimonial-track");
if (testimonialTrack) {
  const testimonialCards = Array.from(testimonialTrack.querySelectorAll(".testimonial-card"));
  const testimonialDots = Array.from(document.querySelectorAll(".testimonial-dot"));
  const testimonialPrev = document.querySelector(".testimonial-prev");
  const testimonialNext = document.querySelector(".testimonial-next");
  const scrollToTestimonial = (index) => {
    const card = testimonialCards[Math.max(0, Math.min(index, testimonialCards.length - 1))];
    if (card) testimonialTrack.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };
  testimonialPrev?.addEventListener("click", () => testimonialTrack.scrollBy({ left: -testimonialTrack.clientWidth, behavior: "smooth" }));
  testimonialNext?.addEventListener("click", () => testimonialTrack.scrollBy({ left: testimonialTrack.clientWidth, behavior: "smooth" }));
  testimonialDots.forEach((dot, index) => dot.addEventListener("click", () => scrollToTestimonial(index)));
  const updateTestimonialDots = () => {
    let active = 0;
    let nearest = Infinity;
    testimonialCards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - testimonialTrack.scrollLeft);
      if (distance < nearest) { nearest = distance; active = index; }
    });
    testimonialDots.forEach((dot, index) => dot.classList.toggle("active", index === active));
  };
  testimonialTrack.addEventListener("scroll", updateTestimonialDots, { passive: true });
  window.addEventListener("resize", updateTestimonialDots);
}
