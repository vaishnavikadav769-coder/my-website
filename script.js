// ================= Data =================
// Edit these arrays to add your own projects and blog posts.

// These are sample projects — replace them with the ones you've actually built.
const projects = [
  { title: "Handwritten Digit Recognizer", desc: "CNN trained on MNIST that recognises digits drawn by the user.", category: "ml", tags: ["Python", "TensorFlow", "CNN"], emoji: "✍️", color: "#d0ebff" },
  { title: "Movie Recommender", desc: "Content-based recommendation system using cosine similarity.", category: "ml", tags: ["Python", "Scikit-learn"], emoji: "🎬", color: "#f3d9fa" },
  { title: "Student Performance Analysis", desc: "Exploratory analysis and visualisation of exam score data.", category: "data", tags: ["Pandas", "Matplotlib"], emoji: "📊", color: "#d3f9d8" },
  { title: "Spam Email Classifier", desc: "Naive Bayes model that flags spam messages with high accuracy.", category: "ml", tags: ["NLP", "Naive Bayes"], emoji: "📧", color: "#ffe3e3" },
  { title: "Personal Portfolio", desc: "This website — responsive, with dark mode and a blog.", category: "web", tags: ["HTML", "CSS", "JS"], emoji: "🌐", color: "#ffe8cc" },
  { title: "To-Do App", desc: "Simple task manager that saves tasks in the browser.", category: "web", tags: ["JavaScript", "LocalStorage"], emoji: "✅", color: "#fff3bf" },
];

const posts = [
  {
    title: "Supervised vs Unsupervised Learning, Simply Explained",
    date: "2026-11-28",
    readTime: "5 min",
    excerpt: "Labelled data vs finding patterns on your own — the two big families of ML.",
    body: [
      "In supervised learning, the model learns from examples that already have the right answer (labels), like emails marked spam or not spam.",
      "In unsupervised learning, there are no labels. The model looks for structure on its own — for example, grouping customers with similar shopping habits.",
      "A quick test: if you can say 'this is the answer I want predicted', it's supervised. If you're asking 'what groups exist here?', it's unsupervised.",
    ],
  },
  {
    title: "My First Semester in AIML: What I Learned",
    date: "2026-10-15",
    readTime: "6 min",
    excerpt: "Python, maths and a lot of debugging — reflections from my first year.",
    body: [
      "Starting in the AIML department, I quickly realised that strong basics in Python and maths matter more than fancy libraries.",
      "Practising small problems every day helped more than long weekend sessions. Linear algebra and statistics finally started to make sense once I used them in code.",
      "My advice to juniors: build small projects early, push them to GitHub, and don't be afraid of errors — they're the best teachers.",
    ],
  },
  {
    title: "How I Built This Portfolio with HTML, CSS & JS",
    date: "2026-12-05",
    readTime: "4 min",
    excerpt: "No frameworks — just the three core web languages and a few neat tricks.",
    body: [
      "HTML gives the page its structure, CSS makes it look good, and JavaScript makes it interactive.",
      "I used CSS variables for the light and dark themes, CSS Grid for the project cards, and JavaScript to render projects and blog posts from simple arrays.",
      "Adding a new post is as easy as adding an object to the posts array in script.js.",
    ],
  },
];

// ================= Helpers =================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// ================= Render projects =================
function renderProjects() {
  $("#projectGrid").innerHTML = projects
    .map(
      (p) => `
      <article class="card" data-category="${p.category}">
        <div class="card-thumb" style="background:${p.color}">${p.emoji}</div>
        <div class="card-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        </div>
      </article>`
    )
    .join("");
}

// Filter buttons
$$(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    $$(".card").forEach((card) => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// ================= Render blog posts =================
function renderPosts(list) {
  $("#postList").innerHTML = list
    .map(
      (post) => `
      <article class="post" data-index="${posts.indexOf(post)}" tabindex="0">
        <p class="post-meta">${formatDate(post.date)} · ${post.readTime} read</p>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <span class="read-more">Read more →</span>
      </article>`
    )
    .join("");
  $("#noPosts").hidden = list.length > 0;
}

// Search
$("#blogSearch").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase().trim();
  renderPosts(posts.filter((p) => (p.title + p.excerpt).toLowerCase().includes(q)));
});

// ================= Post modal =================
const modal = $("#postModal");

function openPost(index) {
  const post = posts[index];
  $("#modalMeta").textContent = `${formatDate(post.date)} · ${post.readTime} read`;
  $("#modalTitle").textContent = post.title;
  $("#modalBody").innerHTML = post.body.map((para) => `<p>${para}</p>`).join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closePost() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

$("#postList").addEventListener("click", (e) => {
  const card = e.target.closest(".post");
  if (card) openPost(card.dataset.index);
});
$("#postList").addEventListener("keydown", (e) => {
  const card = e.target.closest(".post");
  if (card && e.key === "Enter") openPost(card.dataset.index);
});
modal.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-close")) closePost();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closePost();
});

// ================= Dark mode =================
const themeBtn = $("#themeToggle");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀️" : "🌙";
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (_) {}
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (_) {}
setTheme(savedTheme ? savedTheme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);

themeBtn.addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));

// ================= Mobile menu =================
const menuBtn = $("#menuBtn");
const navLinks = $("#navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
});
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", false);
  }
});

// ================= Contact form validation =================
const form = $("#contactForm");

function showError(input, message) {
  const field = input.parentElement;
  field.classList.toggle("invalid", Boolean(message));
  field.querySelector(".error").textContent = message;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let valid = true;

  if (name.length < 2) { showError(form.name, "Please enter your name."); valid = false; }
  else showError(form.name, "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError(form.email, "Please enter a valid email."); valid = false; }
  else showError(form.email, "");

  if (message.length < 10) { showError(form.message, "Message should be at least 10 characters."); valid = false; }
  else showError(form.message, "");

  if (valid) {
    // Connect a real service here (e.g. Formspree, EmailJS) to actually send the message.
    $("#formSuccess").hidden = false;
    form.reset();
    setTimeout(() => ($("#formSuccess").hidden = true), 4000);
  }
});

// ================= Scroll effects =================
// Reveal sections as they enter the screen
const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 }
);
$$(".reveal").forEach((el) => observer.observe(el));

// Highlight the current nav link + show back-to-top button
const sections = $$("main section[id]");
const toTop = $("#toTop");

window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  sections.forEach((sec) => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) link.classList.toggle("active", y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight);
  });
  toTop.classList.toggle("show", window.scrollY > 500);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ================= Init =================
$("#year").textContent = new Date().getFullYear();
renderProjects();
renderPosts(posts);
