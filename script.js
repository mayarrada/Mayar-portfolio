const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  document.querySelectorAll(".project-card").forEach(c => c.hidden = b.dataset.f !== "all" && c.dataset.cat !== b.dataset.f);
}));

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".section-block, .contact-section").forEach(s => { s.classList.add("reveal"); io.observe(s); });
}

const title = document.getElementById("dTitle");
if (title) {
  const id = new URLSearchParams(location.search).get("id");
  const p = Object.hasOwn(projectDetails, id) ? projectDetails[id] : null;
  const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  if (p) {
    title.textContent = p.title;
    document.title = p.title + " | Mayar Rada Mosad";
    document.getElementById("dKind").textContent = p.kicker.toLowerCase();
    document.getElementById("dText").textContent = p.description;
    document.getElementById("dScope").textContent = projectScope[id] || "Key features";
    document.getElementById("dList").append(...projectFeatures[id].map(t => el("li", t)));
    document.getElementById("dTags").append(...p.tags.map(t => el("span", t)));
    document.getElementById("dVisual").innerHTML = projectVisuals[id];
  }
}
