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
