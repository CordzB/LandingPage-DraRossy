/* =====================
   AOS - Animaciones scroll
===================== */
AOS.init({
  duration: 1000,
  once: true
});

/* =====================
   SCROLL ACTIVO (navbar)
===================== */
const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/* =====================
   NAVBAR CAMBIO AL SCROLL
===================== */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* =====================
   NIEVE NAVIDEÑA AUTOMÁTICA
===================== */
const hoy = new Date();
const mesActual = hoy.getMonth(); // Diciembre = 11

if (mesActual === 11) {
  activarNieveNavbar();
}

function activarNieveNavbar() {
  const snowContainer = document.createElement("div");
  snowContainer.classList.add("snow");

  for (let i = 0; i < 20; i++) {
    const snowflake = document.createElement("span");

    snowflake.style.left = Math.random() * 100 + "%";
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";
    snowflake.style.animationDelay = Math.random() * 5 + "s";

    snowContainer.appendChild(snowflake);
  }

  navbar.appendChild(snowContainer);
}

/* =====================
   MENÚ HAMBURGUESA + X
===================== */
/* =====================
   MENÚ HAMBURGUESA (MÓVIL)
===================== */

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

// Abrir / cerrar menú
hamburger.addEventListener("click", (e) => {
  e.stopPropagation(); // evita cierre inmediato
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("open");
});

// Cerrar al hacer click en un enlace
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    hamburger.classList.remove("open");
  });
});

// ❌ IMPORTANTE: elimina el cierre por scroll
// window.addEventListener("scroll", ...)  ← BORRAR
