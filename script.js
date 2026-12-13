// =============================
// ANIMACIÓN FONDO
// =============================

const canvasBg = document.getElementById("bg");

if (canvasBg) {

  const ctxBg = canvasBg.getContext("2d");

  function resizeBg() {
    canvasBg.width = window.innerWidth;
    canvasBg.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeBg);
  resizeBg();

  function drawBackground() {

    ctxBg.clearRect(0, 0, canvasBg.width, canvasBg.height);

    const gradient = ctxBg.createLinearGradient(0, 0, canvasBg.width, canvasBg.height);
    gradient.addColorStop(0, "#12317b");
    gradient.addColorStop(1, "#63B980");

    ctxBg.strokeStyle = gradient;
    ctxBg.lineWidth = 2;
    ctxBg.globalAlpha = 0.35;

    for (let i = 0; i < 70; i++) {

      ctxBg.beginPath();

      for (let x = 0; x < canvasBg.width; x++) {

        let y =
          canvasBg.height / 2 +
          Math.sin(x * 0.002 + Date.now() * 0.00015 + i * 0.25) * 120 +
          Math.sin(i * 0.4 + Date.now() * 0.0002) * 60 +
          i * 12 - 250;

        if (x === 0) ctxBg.moveTo(x, y);
        else ctxBg.lineTo(x, y);

      }

      ctxBg.stroke();
    }

    requestAnimationFrame(drawBackground);
  }

  drawBackground();

}

// =============================
// WORK
// =============================

const items = document.querySelectorAll(".item");
const preview = document.getElementById("preview-img");

if (items.length > 0 && preview) {

  items.forEach(item => {

    item.addEventListener("mouseenter", () => {

      const img = item.getAttribute("data-img");

      preview.src = img;
      preview.style.opacity = 1;

    });

    item.addEventListener("mouseleave", () => {

      preview.style.opacity = 0;

    });

  });

}

// =============================
// CARROUSEL
// =============================

const track = document.querySelector('.social-track');
const prev = document.querySelector('.carousel-arrow.prev');
const next = document.querySelector('.carousel-arrow.next');
const current = document.querySelector('.current-slide');
const total = document.querySelector('.total-slides');

if (track && prev && next) {
  const slides = Array.from(track.querySelectorAll('img'));

  let index = 0;

  total.textContent = String(slides.length).padStart(2, '0');

  function updateCarousel() {
    const slide = slides[index];

    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: 'smooth'
    });

    current.textContent = String(index + 1).padStart(2, '0');
  }

  next.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    updateCarousel();
  });

  prev.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  });
}

// =============================
// MENU HAMBURGUESA
// =============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

  });

  // Cerrar al seleccionar una sección

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");

    });

  });

  // Cerrar con Escape

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      navLinks.classList.remove("active");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");

    }

  });

}
