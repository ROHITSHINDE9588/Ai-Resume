const resumeTemplates = [
  ["Modern", "Modern", "#2563eb", "Clean SaaS-inspired layout"],
  ["ATS Friendly", "ATS", "#334155", "Simple parser-friendly format"],
  ["Executive", "Executive", "#0f766e", "Confident leadership profile"],
  ["Creative", "Creative", "#db2777", "Expressive portfolio style"],
  ["Minimal", "Minimal", "#64748b", "Whitespace-focused structure"],
  ["Corporate", "Corporate", "#1d4ed8", "Formal business presentation"],
  ["Elegant", "Elegant", "#7c3aed", "Refined editorial polish"],
  ["Professional", "Professional", "#0369a1", "Balanced all-role template"],
  ["Student", "Student", "#16a34a", "Education-first format"],
  ["Fresher", "Fresher", "#ea580c", "Entry-level strengths"],
  ["Software Engineer", "Tech", "#0891b2", "Technical project emphasis"],
  ["Designer", "Design", "#be123c", "Portfolio-forward visual resume"]
];

function templateCard([name, category, color, description]) {
  return `
    <div class="col-md-6 col-xl-4 template-result" data-name="${name.toLowerCase()}" data-category="${category.toLowerCase()}">
      <article class="template-card p-3 h-100" data-template="${name}" data-color="${color}">
        <div class="template-mini mb-3" style="--template-color:${color}">
          <div class="accent">
            <div class="avatar"></div>
            <div class="bar"></div>
            <div class="bar short"></div>
            <div class="bar medium"></div>
          </div>
          <div class="body">
            <div class="bar blue"></div>
            <div class="bar medium"></div>
            <div class="bar"></div>
            <div class="bar short mb-4"></div>
            <div class="bar"></div>
            <div class="bar medium"></div>
            <div class="bar short"></div>
          </div>
        </div>
        <div class="d-flex align-items-start justify-content-between gap-3">
          <div>
            <h5 class="mb-1">${name}</h5>
            <p class="template-meta mb-0">${description}</p>
          </div>
          <span class="soft-chip">${category}</span>
        </div>
      </article>
    </div>
  `;
}

function renderTemplates(limit) {
  const grid = document.getElementById("templatesGrid");
  if (!grid) return;
  const source = limit ? resumeTemplates.slice(0, limit) : resumeTemplates;
  grid.innerHTML = source.map(templateCard).join("");
}

function applyTemplateFilters() {
  const search = (document.getElementById("templateSearch")?.value || "").toLowerCase();
  const filter = (document.getElementById("templateFilter")?.value || "all").toLowerCase();
  document.querySelectorAll(".template-result").forEach((card) => {
    const matchesSearch = card.dataset.name.includes(search);
    const matchesFilter = filter === "all" || card.dataset.category.includes(filter);
    card.style.display = matchesSearch && matchesFilter ? "" : "none";
  });
}

function initTemplateInteractions() {
  document.getElementById("templateSearch")?.addEventListener("input", applyTemplateFilters);
  document.getElementById("templateFilter")?.addEventListener("change", applyTemplateFilters);

  document.addEventListener("click", (event) => {
    const card = event.target.closest(".template-card");
    if (!card) return;
    const modal = document.getElementById("templatePreviewModal");
    const name = card.dataset.template;
    const color = card.dataset.color;
    localStorage.setItem("resumeai-template", name);
    localStorage.setItem("resumeai-template-color", color);

    if (modal && window.bootstrap) {
      modal.querySelector(".modal-title").textContent = `${name} Template`;
      modal.querySelector(".template-mini").style.setProperty("--template-color", color);
      modal.querySelector(".selected-template-name").textContent = name;
      bootstrap.Modal.getOrCreateInstance(modal).show();
    }
    window.showToast?.(`${name} template selected`);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const limit = document.getElementById("templatesGrid")?.dataset.limit;
  renderTemplates(limit ? Number(limit) : undefined);
  initTemplateInteractions();
});
