const previewDefaults = {
  fullName: "Alex Morgan",
  email: "alex@email.com",
  phone: "+1 555 0148",
  address: "New York, NY",
  linkedin: "linkedin.com/in/alex",
  github: "github.com/alex",
  portfolio: "alex.dev",
  summary: "Product-minded software engineer with experience building accessible, scalable web interfaces and shipping polished user experiences across fast-moving teams."
};

function fieldValue(name) {
  return document.querySelector(`[name="${name}"]`)?.value.trim() || previewDefaults[name] || "";
}

function esc(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function updatePreview() {
  const paper = document.getElementById("liveResume");
  if (!paper) return;
  const skills = [...document.querySelectorAll("#skillTags .skill-tag span")].map((el) => el.textContent);
  const firstExperience = document.querySelector('[data-repeater="experience"] .repeat-card');
  const company = firstExperience?.querySelector('[name="company"]')?.value || "Northstar Labs";
  const position = firstExperience?.querySelector('[name="position"]')?.value || "Frontend Developer";
  const duration = firstExperience?.querySelector('[name="duration"]')?.value || "2023 - Present";
  const description = firstExperience?.querySelector('[name="description"]')?.value || "Built reusable UI systems, improved page performance, and collaborated with product teams to launch customer-facing features.";
  const templateColor = localStorage.getItem("resumeai-template-color") || "#2563eb";

  paper.innerHTML = `
    <div class="preview-head" style="border-color:${templateColor}">
      <div class="preview-photo"></div>
      <div>
        <div class="preview-name">${esc(fieldValue("fullName"))}</div>
        <div class="preview-contact">${esc(fieldValue("email"))} | ${esc(fieldValue("phone"))} | ${esc(fieldValue("address"))}</div>
        <div class="preview-contact">${esc(fieldValue("linkedin"))} | ${esc(fieldValue("github"))} | ${esc(fieldValue("portfolio"))}</div>
      </div>
    </div>
    <div class="preview-section">
      <h6 style="color:${templateColor}">Professional Summary</h6>
      <p>${esc(fieldValue("summary"))}</p>
    </div>
    <div class="preview-section">
      <h6 style="color:${templateColor}">Experience</h6>
      <strong>${esc(position)}</strong>
      <div class="preview-contact">${esc(company)} | ${esc(duration)}</div>
      <p class="mb-0">${esc(description)}</p>
    </div>
    <div class="preview-section">
      <h6 style="color:${templateColor}">Skills</h6>
      <div class="chip-row">${skills.map((skill) => `<span class="soft-chip">${esc(skill)}</span>`).join("")}</div>
    </div>
    <div class="preview-section">
      <h6 style="color:${templateColor}">Education</h6>
      <strong>B.S. Computer Science</strong>
      <div class="preview-contact">State University | 2022 | CGPA 8.8</div>
    </div>
  `;
}

function rowMarkup(type) {
  const row = {
    education: `
      <div class="repeat-card">
        <div class="d-flex justify-content-between align-items-center mb-3"><strong>Education</strong><button class="remove-row" type="button"><i class="fa-solid fa-xmark"></i></button></div>
        <div class="row g-3">
          <div class="col-md-6"><input class="form-control" name="degree" placeholder="Degree"></div>
          <div class="col-md-6"><input class="form-control" name="college" placeholder="College"></div>
          <div class="col-md-6"><input class="form-control" name="year" placeholder="Year"></div>
          <div class="col-md-6"><input class="form-control" name="cgpa" placeholder="CGPA"></div>
        </div>
      </div>`,
    experience: `
      <div class="repeat-card">
        <div class="d-flex justify-content-between align-items-center mb-3"><strong>Experience</strong><button class="remove-row" type="button"><i class="fa-solid fa-xmark"></i></button></div>
        <div class="row g-3">
          <div class="col-md-6"><input class="form-control" name="company" placeholder="Company"></div>
          <div class="col-md-6"><input class="form-control" name="position" placeholder="Position"></div>
          <div class="col-md-12"><input class="form-control" name="duration" placeholder="Duration"></div>
          <div class="col-12"><textarea class="form-control" name="description" rows="3" placeholder="Description"></textarea></div>
        </div>
      </div>`,
    projects: `
      <div class="repeat-card">
        <div class="d-flex justify-content-between align-items-center mb-3"><strong>Project</strong><button class="remove-row" type="button"><i class="fa-solid fa-xmark"></i></button></div>
        <div class="row g-3">
          <div class="col-md-6"><input class="form-control" name="projectTitle" placeholder="Title"></div>
          <div class="col-md-6"><input class="form-control" name="projectGithub" placeholder="GitHub Link"></div>
          <div class="col-md-12"><input class="form-control" name="projectLive" placeholder="Live Demo"></div>
          <div class="col-12"><textarea class="form-control" name="projectDescription" rows="3" placeholder="Description"></textarea></div>
        </div>
      </div>`,
    simple: `
      <div class="repeat-card">
        <div class="d-flex gap-2"><input class="form-control" placeholder="Add item"><button class="remove-row" type="button"><i class="fa-solid fa-xmark"></i></button></div>
      </div>`
  };
  return row[type] || row.simple;
}

function initRepeaters() {
  document.querySelectorAll("[data-add-row]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.querySelector(`[data-repeater="${button.dataset.addRow}"]`);
      target?.insertAdjacentHTML("beforeend", rowMarkup(button.dataset.rowType || button.dataset.addRow));
      window.showToast?.("Section added");
      updatePreview();
    });
  });

  document.addEventListener("click", (event) => {
    const remove = event.target.closest(".remove-row");
    if (!remove) return;
    remove.closest(".repeat-card")?.remove();
    updatePreview();
    window.showToast?.("Section removed");
  });
}

function seedRepeaters() {
  const education = document.querySelector('[data-repeater="education"]');
  const experience = document.querySelector('[data-repeater="experience"]');
  const projects = document.querySelector('[data-repeater="projects"]');
  if (education && !education.children.length) education.insertAdjacentHTML("beforeend", rowMarkup("education"));
  if (experience && !experience.children.length) experience.insertAdjacentHTML("beforeend", rowMarkup("experience"));
  if (projects && !projects.children.length) projects.insertAdjacentHTML("beforeend", rowMarkup("projects"));
}

function initSkills() {
  const defaults = ["HTML", "CSS", "JavaScript", "React", "Node", "Python"];
  const wrap = document.getElementById("skillTags");
  const input = document.getElementById("skillInput");
  const add = (skill) => {
    if (!wrap || !skill.trim()) return;
    wrap.insertAdjacentHTML("beforeend", `<span class="skill-tag"><span>${skill.trim()}</span><button type="button" aria-label="Remove ${skill.trim()}"><i class="fa-solid fa-xmark"></i></button></span>`);
    updatePreview();
  };
  defaults.forEach(add);
  document.getElementById("addSkill")?.addEventListener("click", () => {
    add(input.value);
    input.value = "";
    window.showToast?.("Skill added");
  });
  input?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("addSkill")?.click();
    }
  });
  wrap?.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    btn.closest(".skill-tag")?.remove();
    updatePreview();
  });
}

function initSteps() {
  const steps = [...document.querySelectorAll(".form-step")];
  const dots = [...document.querySelectorAll(".step-dot")];
  const progress = document.getElementById("builderProgress");
  let current = 0;

  const show = (index) => {
    current = Math.max(0, Math.min(steps.length - 1, index));
    steps.forEach((step, i) => step.classList.toggle("active", i === current));
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.classList.toggle("done", i < current);
    });
    if (progress) progress.style.width = `${((current + 1) / steps.length) * 100}%`;
  };

  document.querySelectorAll("[data-next-step]").forEach((button) => button.addEventListener("click", () => show(current + 1)));
  document.querySelectorAll("[data-prev-step]").forEach((button) => button.addEventListener("click", () => show(current - 1)));
  dots.forEach((dot, index) => dot.addEventListener("click", () => show(index)));
  show(0);
}

function initAutosaveAndValidation() {
  const indicator = document.getElementById("autosaveIndicator");
  let timer;
  document.querySelectorAll("input, textarea, select").forEach((field) => {
    field.addEventListener("input", () => {
      updatePreview();
      if (!indicator) return;
      indicator.textContent = "Saving...";
      clearTimeout(timer);
      timer = setTimeout(() => {
        indicator.textContent = "Autosaved";
      }, 650);
    });
  });

  document.getElementById("resumeForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      window.showToast?.("Please complete the required fields");
      return;
    }
    window.showToast?.("Resume saved in this frontend demo");
  });

  document.getElementById("generateSummary")?.addEventListener("click", () => {
    const summary = document.querySelector('[name="summary"]');
    if (summary) {
      summary.value = "AI-assisted professional summary generated from your role, skills, projects, and experience. Refine this copy to match the opportunity you are applying for.";
      updatePreview();
      window.showToast?.("AI summary generated");
    }
  });
}

function initDragOrdering() {
  const list = document.getElementById("dragSections");
  if (!list) return;
  list.addEventListener("dragstart", (event) => event.target.closest(".drag-item")?.classList.add("dragging"));
  list.addEventListener("dragend", (event) => {
    event.target.closest(".drag-item")?.classList.remove("dragging");
    window.showToast?.("Section order updated");
  });
  list.addEventListener("dragover", (event) => {
    event.preventDefault();
    const dragging = list.querySelector(".dragging");
    const after = [...list.querySelectorAll(".drag-item:not(.dragging)")].find((item) => event.clientY <= item.getBoundingClientRect().top + item.offsetHeight / 2);
    if (dragging) list.insertBefore(dragging, after || null);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initSteps();
  initRepeaters();
  seedRepeaters();
  initSkills();
  initAutosaveAndValidation();
  initDragOrdering();
  updatePreview();
});
