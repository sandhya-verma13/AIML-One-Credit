const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const typedText = document.getElementById("typedText");
const filterWrap = document.getElementById("projectFilters");
const projectCards = [...document.querySelectorAll(".project-card")];
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const roles = [
  "intelligent web applications",
  "machine learning solutions",
  "computer vision projects",
  "impactful user experiences"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function runTyping() {
  const current = roles[roleIndex];

  if (!deleting) {
    typedText.textContent = current.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(runTyping, 1200);
      return;
    }
  } else {
    typedText.textContent = current.slice(0, charIndex - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(runTyping, deleting ? 50 : 90);
}

runTyping();

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.innerHTML = '<i class="fa-regular fa-sun"></i>';
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
  themeToggle.innerHTML =
    next === "dark"
      ? '<i class="fa-regular fa-sun"></i>'
      : '<i class="fa-regular fa-moon"></i>';
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

filterWrap.addEventListener("click", (event) => {
  const target = event.target;
  if (!target.classList.contains("filter-btn")) return;

  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  target.classList.add("active");

  const filter = target.dataset.filter;
  projectCards.forEach((card) => {
    const tags = card.dataset.category.split(" ");
    const match = filter === "all" || tags.includes(filter);
    card.style.display = match ? "block" : "none";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thank you. Your message was captured locally (frontend demo).";
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navAnchors.forEach((a) => a.classList.remove("active"));
      const active = navAnchors.find((a) => a.getAttribute("href") === `#${section.id}`);
      if (active) active.classList.add("active");
    }
  });
});
