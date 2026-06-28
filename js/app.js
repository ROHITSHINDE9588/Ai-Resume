(function () {
  const inPages = location.pathname.replace(/\\/g, "/").includes("/pages/");
  const pagePath = (file) => (inPages ? file : `pages/${file}`);
  const assetPath = (file) => (inPages ? `../${file}` : file);

  const navLinks = [
    ["home", "Home", "home.html"],
    ["builder", "Builder", "builder.html"],
    ["templates", "Templates", "templates.html"],
    ["dashboard", "Dashboard", "dashboard.html"],
    ["pricing", "Pricing", "pricing.html"],
    ["contact", "Contact", "contact.html"]
  ];

  function currentPage() {
    return document.body.dataset.page || "home";
  }

  function renderNavbar() {
    const mount = document.getElementById("siteNavbar");
    if (!mount) return;
    const active = currentPage();
    mount.innerHTML = `
      <nav class="navbar navbar-expand-lg fixed-top site-navbar">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center gap-2" href="${pagePath("home.html")}" aria-label="ResumeAI home">
            <span class="brand-mark"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
            <span>ResumeAI</span>
          </a>
          <div class="d-flex align-items-center gap-2 order-lg-2">
            <button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle dark mode">
              <i class="fa-solid fa-moon"></i>
            </button>
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
          <div class="collapse navbar-collapse order-lg-1" id="mainNav">
            <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1 py-3 py-lg-0">
              ${navLinks.map(([key, label, file]) => `
                <li class="nav-item"><a class="nav-link ${active === key ? "active" : ""}" href="${pagePath(file)}">${label}</a></li>
              `).join("")}
            </ul>
          </div>
        </div>
      </nav>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("siteFooter");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <div class="d-flex align-items-center gap-2 mb-3">
                <span class="brand-mark"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
                <h5 class="mb-0 text-white">ResumeAI</h5>
              </div>
              <p class="mb-4">A premium frontend resume builder experience with live previews, templates, and polished productivity flows.</p>
              <div class="d-flex gap-2 justify-content-start justify-content-sm-center justify-content-lg-start">
                <a class="icon-box" href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
                <a class="icon-box" href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                <a class="icon-box" href="#" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
              </div>
            </div>
            <div class="col-6 col-lg-2">
              <h6 class="text-white mb-3">Quick Links</h6>
              <div class="d-grid gap-2">
                <a href="${pagePath("builder.html")}">Builder</a>
                <a href="${pagePath("templates.html")}">Templates</a>
                <a href="${pagePath("dashboard.html")}">Dashboard</a>
                <a href="${pagePath("pricing.html")}">Pricing</a>
              </div>
            </div>
            <div class="col-6 col-lg-2">
              <h6 class="text-white mb-3">Resources</h6>
              <div class="d-grid gap-2">
                <a href="${pagePath("about.html")}">About</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms</a>
                <a href="${pagePath("contact.html")}">Contact</a>
              </div>
            </div>
            <div class="col-lg-4">
              <h6 class="text-white mb-3">Newsletter</h6>
              <p>Get resume design tips and template updates.</p>
              <form class="d-flex gap-2 newsletter-form">
                <input class="form-control newsletter-input" type="email" placeholder="Email address" required>
                <button class="btn btn-primary px-3" type="submit"><i class="fa-solid fa-paper-plane"></i></button>
              </form>
            </div>
          </div>
          <div class="border-top border-secondary mt-4 pt-4 d-flex flex-column flex-md-row justify-content-between gap-2">
            <span>Copyright 2026 ResumeAI. All rights reserved.</span>
            <span>Frontend only demo.</span>
          </div>
        </div>
      </footer>
    `;
  }

  function setTheme(mode) {
    document.body.classList.toggle("dark-mode", mode === "dark");
    localStorage.setItem("resumeai-theme", mode);
    const icon = document.querySelector("#themeToggle i");
    if (icon) icon.className = mode === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  function initTheme() {
    const stored = localStorage.getItem("resumeai-theme") || "light";
    setTheme(stored);
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      setTheme(document.body.classList.contains("dark-mode") ? "light" : "dark");
      window.showToast?.("Theme updated");
    });
  }

  function initScrollEffects() {
    const nav = document.querySelector(".site-navbar");
    const back = document.createElement("button");
    back.className = "back-to-top";
    back.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    back.setAttribute("aria-label", "Back to top");
    document.body.appendChild(back);

    const onScroll = () => {
      nav?.classList.toggle("scrolled", window.scrollY > 12);
      back.classList.toggle("show", window.scrollY > 540);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    back.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    }, { threshold: 0.16 });
    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
  }

  function initCounters() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count || 0);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 48));
      const tick = () => {
        current = Math.min(target, current + step);
        el.textContent = current.toLocaleString();
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
    });
  }

  function initInteractions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest(".btn");
      if (button) {
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = `${event.clientX - rect.left}px`;
        ripple.style.top = `${event.clientY - rect.top}px`;
        button.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      }

      const faq = event.target.closest(".faq-button");
      if (faq) faq.closest(".faq-item")?.classList.toggle("open");

      if (event.target.closest("[data-print]")) {
        window.print();
      }

      const fullscreen = event.target.closest("[data-fullscreen]");
      if (fullscreen) {
        const target = document.querySelector(fullscreen.dataset.fullscreen);
        if (target?.requestFullscreen) target.requestFullscreen();
      }

      if (event.target.closest("[data-fake-download]")) {
        window.showToast("PDF download prepared in this frontend demo");
      }
    });

    document.querySelectorAll(".newsletter-form, .contact-form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.classList.add("was-validated");
          return;
        }
        window.showToast("Thanks. This frontend demo captured the interaction.");
        form.reset();
      });
    });
  }

  function initPreviewControls() {
    const range = document.getElementById("zoomRange");
    const stage = document.getElementById("previewStage");
    const paper = document.getElementById("previewPaper");
    const color = localStorage.getItem("resumeai-template-color");
    if (range && stage) {
      const applyZoom = () => stage.style.setProperty("--zoom", Number(range.value) / 100);
      range.addEventListener("input", applyZoom);
      applyZoom();
    }
    if (paper && color) {
      paper.querySelector(".preview-head")?.style.setProperty("border-color", color);
      paper.querySelectorAll(".preview-section h6").forEach((heading) => heading.style.color = color);
    }
  }

  function initDashboardFilters() {
    const search = document.getElementById("dashboardSearch");
    const filter = document.getElementById("dashboardFilter");
    const rows = [...document.querySelectorAll(".resume-row")];
    if (!search && !filter) return;
    const apply = () => {
      const query = (search?.value || "").toLowerCase();
      const status = (filter?.value || "all").toLowerCase();
      rows.forEach((row) => {
        const matchesQuery = row.dataset.title.includes(query);
        const matchesStatus = status === "all" || row.dataset.status === status;
        row.style.display = matchesQuery && matchesStatus ? "" : "none";
      });
    };
    search?.addEventListener("input", apply);
    filter?.addEventListener("change", apply);
  }

  window.showToast = function showToast(message) {
    let stack = document.querySelector(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      document.body.appendChild(stack);
    }
    const toast = document.createElement("div");
    toast.className = "app-toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-primary me-2"></i>${message}`;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(14px)";
      setTimeout(() => toast.remove(), 240);
    }, 2600);
  };

  window.resumeAIPaths = { pagePath, assetPath };

  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderFooter();
    initTheme();
    initScrollEffects();
    initCounters();
    initInteractions();
    initPreviewControls();
    initDashboardFilters();
  });
})();
