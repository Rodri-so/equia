/* =========================================================
   Interactividad común a todas las páginas (solo lado cliente).
   ========================================================= */
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  markActiveLink();
  initFaq();
  initBlogFilters();
  initPricingToggle();
  initReveal();
  initContactForm();
  initNewsletter();
  initBackToTop();
  setYear();
});

/* Menú adaptativo (hamburguesa) */
function initMenu() {
  const toggle = document.querySelector(".nav__toggle");
  const list = document.querySelector(".nav__list");
  if (!toggle || !list) return;
  toggle.addEventListener("click", () => {
    const open = list.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

/* Resalta el enlace de la página actual */
function markActiveLink() {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__list a").forEach((a) => {
    if (a.getAttribute("href").split("/").pop() === current) a.classList.add("active");
  });
}

/* Acordeón de preguntas frecuentes */
function initFaq() {
  document.querySelectorAll(".faq__question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", !expanded);
      btn.nextElementSibling.classList.toggle("open");
    });
  });
}

/* Filtro de entradas del blog por categoría */
function initBlogFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const posts = document.querySelectorAll("[data-category]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      posts.forEach((p) => {
        p.hidden = cat !== "all" && p.dataset.category !== cat;
      });
    });
  });
}

/* Cambio de precios mensual / anual */
function initPricingToggle() {
  const toggle = document.querySelector("#billing-toggle");
  if (!toggle) return;
  const update = () => {
    const yearly = toggle.checked;
    document.querySelectorAll("[data-monthly]").forEach((el) => {
      const value = yearly ? el.dataset.yearly : el.dataset.monthly;
      el.innerHTML = `${value} €<small>/${yearly ? "año" : "mes"}</small>`;
    });
  };
  toggle.addEventListener("change", update);
  update();
}

/* Animación de aparición al hacer scroll */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((i) => obs.observe(i));
}

/* Validación del formulario de contacto */
function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const alertBox = document.querySelector("#form-alert");
  const message = form.querySelector("#mensaje");
  const counter = form.querySelector("#contador");
  const MAX = 500;

  if (message && counter) {
    message.addEventListener("input", () => {
      counter.textContent = `${message.value.length}/${MAX}`;
    });
  }

  const rules = {
    nombre: (v) => v.trim().length >= 2 || "Introduce tu nombre (mínimo 2 caracteres).",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Introduce un correo electrónico válido.",
    telefono: (v) => v.trim() === "" || /^\+?[0-9\s]{9,15}$/.test(v.trim()) || "El teléfono debe tener entre 9 y 15 dígitos.",
    motivo: (v) => v !== "" || "Selecciona el motivo de tu consulta.",
    mensaje: (v) => (v.trim().length >= 20 && v.length <= MAX) || `El mensaje debe tener entre 20 y ${MAX} caracteres.`,
    privacidad: (_, el) => el.checked || "Debes aceptar la política de privacidad.",
  };

  const validateField = (name) => {
    const el = form.elements[name];
    if (!el) return true;
    const result = rules[name](el.value, el);
    const errorEl = form.querySelector(`#error-${name}`);
    const ok = result === true;
    el.classList.toggle("invalid", !ok);
    el.setAttribute("aria-invalid", !ok);
    if (errorEl) errorEl.textContent = ok ? "" : result;
    return ok;
  };

  Object.keys(rules).forEach((name) => {
    const el = form.elements[name];
    if (el) el.addEventListener(el.type === "checkbox" ? "change" : "blur", () => validateField(name));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allOk = Object.keys(rules).map(validateField).every(Boolean);
    alertBox.className = "alert";
    if (!allOk) {
      alertBox.classList.add("alert--error");
      alertBox.textContent = "Revisa los campos marcados en rojo antes de enviar.";
      form.querySelector(".invalid")?.focus();
      return;
    }
    const nombre = form.elements.nombre.value.trim().split(" ")[0];
    alertBox.classList.add("alert--success");
    alertBox.textContent = `¡Gracias, ${nombre}! Hemos recibido tu solicitud y te responderemos en un plazo de 48 horas.`;
    form.reset();
    if (counter) counter.textContent = `0/${MAX}`;
  });
}

/* Validación del formulario del boletín */
function initNewsletter() {
  const form = document.querySelector("#newsletter-form");
  if (!form) return;
  const input = form.querySelector("#news-email");
  const msg = document.querySelector("#news-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    input.classList.toggle("invalid", !ok);
    msg.style.color = ok ? "var(--color-success)" : "var(--color-error)";
    msg.textContent = ok ? "¡Suscripción completada! Revisa tu correo." : "Introduce un correo electrónico válido.";
    if (ok) form.reset();
  });
}

/* Botón para volver al principio de la página */
function initBackToTop() {
  const btn = document.createElement("button");
  btn.className = "back-to-top";
  btn.setAttribute("aria-label", "Volver arriba");
  btn.textContent = "↑";
  document.body.appendChild(btn);
  window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 500));
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function setYear() {
  document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));
}
