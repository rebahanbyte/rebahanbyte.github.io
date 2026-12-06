/* ==========================================================================
   Rebahan Byte — Shared Utilities (Theme, i18n, Reveal, CountUp, Toast)
   ========================================================================== */

(function () {
  const STORAGE_THEME = "rb_theme";
  const STORAGE_LANG = "rb_lang";

  function initTheme(buttonId) {
    const root = document.documentElement;
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "light" || saved === "dark") {
      root.dataset.theme = saved;
    }

    const btn = document.getElementById(buttonId);
    if (!btn) return;

    const syncLabel = () => {
      const dark = root.dataset.theme === "dark";
      btn.setAttribute("aria-pressed", String(dark));
      btn.title = dark ? "Beralih ke mode terang" : "Beralih ke mode gelap";
    };

    syncLabel();
    btn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_THEME, root.dataset.theme);
      syncLabel();
    });
  }

  function initHeaderScroll() {
    const header = document.querySelector("header.top");
    if (!header) return;
    const update = () => header.classList.toggle("scrolled", window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initI18n(enDict, onLangChange) {
    const idCache = new Map();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      idCache.set(el, el.innerHTML);
    });

    const buttons = document.querySelectorAll("[data-lang]");

    function applyLang(lang) {
      const target = lang === "en" ? "en" : "id";
      document.documentElement.lang = target;
      localStorage.setItem(STORAGE_LANG, target);

      buttons.forEach((b) => b.classList.toggle("on", b.dataset.lang === target));

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (target === "en" && enDict && Object.prototype.hasOwnProperty.call(enDict, key)) {
          el.innerHTML = enDict[key];
        } else if (idCache.has(el)) {
          el.innerHTML = idCache.get(el);
        }
      });

      if (typeof onLangChange === "function") {
        onLangChange(target);
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });

    const saved = localStorage.getItem(STORAGE_LANG);
    applyLang(saved === "en" ? "en" : "id");

    return {
      getLang: () => document.documentElement.lang || "id",
      applyLang,
    };
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initCountUp() {
    const counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    const animate = (el) => {
      const to = parseFloat(el.dataset.countTo);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const start = performance.now();
      const duration = 900;

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = to * eased;
        el.textContent = decimals > 0
          ? val.toFixed(decimals).replace(".", ",")
          : String(Math.round(val));
        if (t < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function formatBytesMB(bytes) {
    if (!bytes || Number.isNaN(bytes)) return null;
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1).replace(".", ",")} MB`;
  }

  window.RBShared = {
    initTheme,
    initHeaderScroll,
    initI18n,
    initReveal,
    initCountUp,
    showToast,
    formatBytesMB,
  };
})();
