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


// Click-to-enlarge clinic gallery images with accessible close behaviour.
const zoomableClinicPhotos = Array.from(document.querySelectorAll('.clinic-photo-zoom img'));
if (zoomableClinicPhotos.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'aura-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Enlarged clinic photograph');
  lightbox.innerHTML = '<button class="aura-lightbox-close" type="button" aria-label="Close enlarged photograph">&times;</button><img class="aura-lightbox-image" alt=""><div class="aura-lightbox-caption"></div>';
  document.body.appendChild(lightbox);
  const enlargedImage = lightbox.querySelector('.aura-lightbox-image');
  const enlargedCaption = lightbox.querySelector('.aura-lightbox-caption');
  const closeLightboxButton = lightbox.querySelector('.aura-lightbox-close');
  let lastFocusedPhoto = null;
  const openLightbox = (photo) => {
    lastFocusedPhoto = photo;
    enlargedImage.src = photo.currentSrc || photo.src;
    enlargedImage.alt = photo.alt || 'Aura Aesthetic Dental Clinic';
    const caption = photo.closest('figure')?.querySelector('figcaption strong');
    enlargedCaption.textContent = caption?.textContent || photo.alt || '';
    lightbox.classList.add('is-open');
    document.body.classList.add('lightbox-open');
    closeLightboxButton.focus();
  };
  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    enlargedImage.removeAttribute('src');
    lastFocusedPhoto?.closest('figure')?.focus();
  };
  zoomableClinicPhotos.forEach(photo => {
    const figure = photo.closest('figure');
    figure.addEventListener('click', () => openLightbox(photo));
    figure.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openLightbox(photo); }
    });
  });
  closeLightboxButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (lightbox.classList.contains('is-open') && event.key === 'Escape') closeLightbox();
  });
}
