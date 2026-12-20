const WHATSAPP_NUMBER = "573005479099"; // Modificable aquí

(() => {
  "use strict";

  const DEFAULT_WA_MESSAGE = "Hola, vi la página de Santo y Seña y quiero consultar disponibilidad y tarifas para un evento.";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  /* ----------------------------------------------------------------------
     WhatsApp: todos los enlaces [data-wa] se construyen desde WHATSAPP_NUMBER.
     El mensaje se puede personalizar por botón con data-wa-message="...".
     ---------------------------------------------------------------------- */
  function formatPhone(raw) {
    const digits = String(raw).replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("57")) {
      return `+57 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
    }
    return `+${digits}`;
  }

  function initWhatsApp() {
    const number = String(WHATSAPP_NUMBER).replace(/\D/g, "");

    $$("[data-wa]").forEach((link) => {
      const message = link.dataset.waMessage || DEFAULT_WA_MESSAGE;
      link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    $$("[data-wa-display]").forEach((el) => {
      el.textContent = formatPhone(number);
    });
  }

  /* ---------------------------- Año del footer ---------------------------- */
  function initYear() {
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------- Header al hacer scroll ----------------------- */
  function initHeader() {
    const header = $("#site-header");
    if (!header) return;

    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ---------------------------- Menú móvil -------------------------------- */
  function initMobileMenu() {
    const toggle = $("#nav-toggle");
    const menu = $("#mobile-menu");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.hidden = !open;
    };

    toggle.addEventListener("click", () => setOpen(menu.hidden));

    $$("a", menu).forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });

    const desktop = window.matchMedia("(min-width: 900px)");
    const handleBreakpoint = (event) => {
      if (event.matches) setOpen(false);
    };

    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", handleBreakpoint);
    } else {
      desktop.addListener(handleBreakpoint);
    }
  }

  /* ------------------- Enlace activo según la sección visible ------------ */
  function initActiveNav() {
    const links = $$(".nav-link[data-nav]");
    if (!links.length || !("IntersectionObserver" in window)) return;

    const sectionIds = ["inicio", "nosotros", "fiestas", "repertorio", "en-vivo", "reservar"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const ratios = new Map(sections.map((section) => [section.id, 0]));

    const paint = () => {
      let currentId = null;
      let highest = 0;

      ratios.forEach((ratio, id) => {
        if (ratio > highest) {
          highest = ratio;
          currentId = id;
        }
      });

      links.forEach((link) => {
        if (link.dataset.nav === currentId) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        paint();
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: [0, 0.01, 0.2, 0.5, 0.8, 1] }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ----------------------- Repertorio con filtros ------------------------ */
  function initRepertoire() {
    const list = $("#song-list");
    if (!list) return;

    const section = list.closest(".repertoire") || document;
    const buttons = $$(".filter", section);
    const songs = $$(".song", list);
    const countEl = $("#rep-count");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationTimer = null;

    const labelFor = (total) => (total === 1 ? "1 canción" : `${total} canciones`);

    const applyFilter = (filter, animate) => {
      let shown = 0;

      songs.forEach((song) => {
        const matches = filter === "all" || song.dataset.category === filter;
        song.classList.toggle("is-hidden", !matches);
        if (matches) {
          song.style.setProperty("--order", String(shown));
          shown += 1;
        }
      });

      buttons.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      if (countEl) countEl.textContent = labelFor(shown);

      if (animate && !reduceMotion) {
        window.clearTimeout(animationTimer);
        list.classList.remove("is-animating");
        void list.offsetWidth; // reinicia la animación
        list.classList.add("is-animating");
        animationTimer = window.setTimeout(() => list.classList.remove("is-animating"), 900);
      }
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        if (button.classList.contains("is-active")) return;
        applyFilter(button.dataset.filter || "all", true);
      });
    });

    applyFilter("all", false);
  }

  /* ----------------------------------------------------------------------
     Fallback de imágenes: el atributo onerror de cada <img> ya marca el
     contenedor como .is-fallback. Esto cubre además imágenes que fallaron
     antes de que el script estuviera listo.
     ---------------------------------------------------------------------- */
  function initImageFallbacks() {
    $$("[data-fallback] > img").forEach((img) => {
      const markAsMissing = () => {
        const wrapper = img.closest("[data-fallback]");
        if (wrapper) wrapper.classList.add("is-fallback");
        img.hidden = true;
      };

      if (img.complete && img.naturalWidth === 0) markAsMissing();
      img.addEventListener("error", markAsMissing);
    });
  }

  initWhatsApp();
  initYear();
  initHeader();
  initMobileMenu();
  initActiveNav();
  initRepertoire();
  initImageFallbacks();
})();
