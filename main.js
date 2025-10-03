const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__btns", {
  ...scrollRevealOption,
  delay: 1500,
});

// === ANIMASI SCROLLREVEAL ===
ScrollReveal({
  distance: "60px",
  duration: 2000,
  delay: 200,
  reset: true, // kalau true, animasi muncul lagi tiap scroll balik
});

// Judul Section
ScrollReveal().reveal(".project__left h2", { origin: "left" });

// Paragraf
ScrollReveal().reveal(".project__left p", { origin: "bottom", interval: 200 });

// Quote
ScrollReveal().reveal(".project__left blockquote", {
  origin: "left",
  delay: 500,
  scale: 0.9,
  opacity: 0,
});

// Peran Saya (icon box)
ScrollReveal().reveal(".roles .role", {
  origin: "top",
  interval: 200,
  scale: 0.8,
});

// Goals (card)
ScrollReveal().reveal(".goals .goal", {
  origin: "bottom",
  interval: 250,
  scale: 0.9,
  opacity: 0.6,
});

// Inisialisasi ScrollReveal
const sr = ScrollReveal({
  distance: "60px",
  duration: 1200,
  delay: 200,
  reset: true, // biar animasi bisa diulang tiap scroll
});

// Animasi kartu kiri (masuk dari kiri + zoom)
sr.reveal(".survey__card:first-child", {
  origin: "left",
  scale: 0.85,
  delay: 300,
});

// Animasi kartu tengah (masuk dari bawah)
sr.reveal(".survey__card:nth-child(2)", {
  origin: "bottom",
  scale: 0.9,
  delay: 500,
});

// Animasi kartu kanan (masuk dari kanan + zoom)
sr.reveal(".survey__card:last-child", {
  origin: "right",
  scale: 0.85,
  delay: 700,
});

// Animasi saat halaman di refresh / scroll masuk
ScrollReveal({
  reset: false, // kalau true animasi muncul terus tiap scroll
  distance: "50px",
  duration: 1200,
  delay: 200,
});

ScrollReveal().reveal(".survey__header", { origin: "top" });
ScrollReveal().reveal(".survey__card", {
  origin: "bottom",
  interval: 200, // delay antar card biar muncul satu-satu
});

// Animasi scroll untuk semua arah
const animatedElements = document.querySelectorAll(
  ".animate-left, .animate-right, .animate-top, .animate-bottom"
);

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        scrollObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

animatedElements.forEach((el) => scrollObserver.observe(el));

const explore = document.querySelector(".explore__wrapper-inner");

const exploreContent = Array.from(explore.children);

exploreContent.forEach((item) => {
  const duplicateNode = item.cloneNode(true);
  duplicateNode.setAttribute("aria-hidden", true);
  explore.appendChild(duplicateNode);
});

ScrollReveal().reveal(".destination__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".showcase__image img", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".showcase__content h4", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".showcase__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".showcase__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".banner__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".discover__card", {
  ...scrollRevealOption,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
});
