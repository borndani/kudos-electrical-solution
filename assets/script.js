// Replace these sample values with the company's real contact details.
const BUSINESS = {
  email: "yourbusiness@gmail.com",
  whatsapp: "2348000000000", // Country code + number, digits only
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/"
};

document.querySelectorAll("[data-email]").forEach(link => link.href = `mailto:${BUSINESS.email}`);
document.querySelectorAll("[data-whatsapp]").forEach(link => link.href = `https://wa.me/${BUSINESS.whatsapp}`);
document.querySelectorAll("[data-instagram]").forEach(link => link.href = BUSINESS.instagram);
document.querySelectorAll("[data-facebook]").forEach(link => link.href = BUSINESS.facebook);

// Slide-out mobile navigation.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  document.addEventListener("click", event => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
      navigation.classList.remove("show");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });
}

// Dropdown menus respond to taps and clicks.
document.querySelectorAll(".drop-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const menu = button.closest(".dropdown");
    menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(menu.classList.contains("open")));
  });
});

// Shared carousel with automatic rotation and manual controls.
const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll(".dots button")];
let currentSlide = 0;
let carouselTimer;
function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}
function startCarousel() {
  if (slides.length > 1) carouselTimer = setInterval(() => showSlide(currentSlide + 1), 5500);
}
document.querySelector(".slide-control.prev")?.addEventListener("click", () => {
  showSlide(currentSlide - 1); clearInterval(carouselTimer); startCarousel();
});
document.querySelector(".slide-control.next")?.addEventListener("click", () => {
  showSlide(currentSlide + 1); clearInterval(carouselTimer); startCarousel();
});
dots.forEach((dot, index) => dot.addEventListener("click", () => {
  showSlide(index); clearInterval(carouselTimer); startCarousel();
}));
startCarousel();

// Prepare an email enquiry in the visitor's email application.
document.querySelector(".contact-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(form.get("subject"));
  const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
  window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
});
