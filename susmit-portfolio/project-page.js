(function () {
  "use strict";

  const projects = window.PORTFOLIO_PROJECTS || [];
  const slug = document.body.dataset.projectId;
  const index = projects.findIndex(function (project) { return project.slug === slug; });
  const project = projects[index];

  if (!project) {
    document.getElementById("projectTitle").textContent = "Project not found";
    return;
  }

  function numberLabel(value) {
    return String(value + 1).padStart(2, "0");
  }

  document.title = project.title + " — Susmit S. Vaishnav";
  document.getElementById("projectTitle").textContent = project.title;
  document.getElementById("projectCategory").textContent = project.category;
  document.getElementById("projectDescription").textContent = project.description;
  document.getElementById("projectNumber").textContent = numberLabel(index) + " / " + String(projects.length).padStart(2, "0");

  const image = document.getElementById("projectImage");
  image.src = "../" + project.cover;
  image.alt = project.title + " project artwork";

  const tags = document.getElementById("projectFocus");
  project.focus.forEach(function (label) {
    const tag = document.createElement("span");
    tag.textContent = label;
    tags.append(tag);
  });

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const previousLink = document.getElementById("previousProject");
  const nextLink = document.getElementById("nextProject");

  previousLink.href = previous.slug + ".html";
  previousLink.querySelector("strong").textContent = previous.title;
  previousLink.querySelector("small").textContent = "← PREVIOUS · " + numberLabel((index - 1 + projects.length) % projects.length) + " / " + String(projects.length).padStart(2, "0");

  nextLink.href = next.slug + ".html";
  nextLink.querySelector("strong").textContent = next.title;
  nextLink.querySelector("small").textContent = "NEXT · " + numberLabel((index + 1) % projects.length) + " / " + String(projects.length).padStart(2, "0") + " →";

  const year = document.getElementById("copyrightYear");
  if (year) year.textContent = String(new Date().getFullYear());
})();
