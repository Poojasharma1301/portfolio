const $ = id => document.getElementById(id);
const tags = a => `<div class="tags">${a.map(t => `<span>${t}</span>`).join("")}</div>`;
const icons = [
  ["bars", '<path d="M9 42V28M19 42V18M29 42V24M39 42V8"/>'],
  ["line", '<rect x="4" y="8" width="40" height="32" rx="4"/><path class="trace" pathLength="1" d="M10 32L19 22L26 28L38 15"/>'],
  ["net", '<path d="M10 36L22 20L38 30M22 20L36 9"/><circle cx="10" cy="36" r="4"/><circle cx="22" cy="20" r="4"/><circle cx="38" cy="30" r="4"/><circle cx="36" cy="9" r="4"/>'],
  ["spin", '<circle cx="24" cy="24" r="17" stroke-dasharray="70 37"/><circle cx="24" cy="24" r="6"/>']
];
$("skillList").innerHTML = Object.entries(skills).map(([k, v], i) => `<article><svg class="ico ${icons[i][0]}" viewBox="0 0 48 48" aria-hidden="true">${icons[i][1]}</svg><h3>${k}</h3>${tags(v)}</article>`).join("");
$("expList").innerHTML = [...new Set(internships.map(i => i[1]))].map(t => `<h3 class="track">${t}</h3><div class="grid">` + internships.filter(i => i[1] === t).map(([id, , role, co, dates]) =>
  `<article><h3>${co}</h3><p>${role}<br>${dates}</p><p><a href="detail.html?e=${id}">Details and certificate</a></p></article>`).join("") + "</div>").join("");
$("certList").innerHTML = certs.map(([t, by, d, n]) => `<article><img class="cert" src="assets/certs/${n === 9 ? "bcg" : "c-" + n}.jpg" alt="${t} certificate" loading="lazy" draggable="false"><h3>${t}</h3><p>${by}, ${d}</p><p>${view("View certificate", [`assets/certs/${n === 9 ? "bcg" : "c-" + n}.jpg`])}</p></article>`).join("");
function show(cat) {
  sessionStorage.setItem("filter", cat);
  $("projectList").innerHTML = projects.filter(p => cat === "All" || p[2] === cat).map(([id, title, , text, , s]) =>
    `<article><h3>${title}</h3><p>${text}</p>${tags(s)}<p><a href="detail.html?p=${id}">Know more</a></p></article>`).join("");
  [...$("filters").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === cat));
}
["All", ...new Set(projects.map(p => p[2]))].forEach(c => {
  const b = document.createElement("button"); b.textContent = c; b.onclick = () => show(c); $("filters").append(b);
});
const saved = sessionStorage.getItem("filter");
show(projects.some(p => p[2] === saved) ? saved : "All");
const menu = $("menu"), nav = document.querySelector("nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); };

// fade sections in and count numbers up when they scroll into view
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  seen.unobserve(e.target);
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-n]").forEach(el => {
    const end = +el.dataset.n, digits = el.dataset.n.includes(".") ? 1 : 0, start = performance.now();
    const step = now => {
      const k = Math.max(0, Math.min((now - start) / 1200, 1));
      el.textContent = (end * k).toFixed(digits);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}), { threshold: 0 });
document.querySelectorAll("section:not(.hero)").forEach(s => { s.classList.add("reveal"); seen.observe(s); });

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
// highlight the current section in the sidebar
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) [...nav.children].forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach(s => spy.observe(s));

// typing headline
const phrases = ["Transforming Complex Data Into Clear Business Decisions.", "Turning Data Into Insights, Insights Into Impact.", "Driving Smarter Decisions Through Data-Driven Analytics."];
let p = 0, n = phrases[0].length, dir = -1;
function type() {
  n += dir; $("typed").textContent = phrases[p].slice(0, n) || "\u00a0";
  let wait = dir > 0 ? 70 : 35;
  if (n === phrases[p].length) { dir = -1; wait = 1800; }
  if (n === 0) { dir = 1; p = (p + 1) % phrases.length; }
  setTimeout(type, wait);
}
if (!still) setTimeout(type, 2000);

// moving network of data points
const cv = $("bg"), g = cv.getContext("2d");
const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
size(); addEventListener("resize", size);
const dots = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), dx: (Math.random() - .5) / 2500, dy: (Math.random() - .5) / 2500 }));
function draw() {
  g.clearRect(0, 0, cv.width, cv.height);
  dots.forEach((a, i) => {
    a.x = (a.x + a.dx + 1) % 1; a.y = (a.y + a.dy + 1) % 1;
    const x = a.x * cv.width, y = a.y * cv.height;
    g.fillStyle = "#3fe0c099"; g.fillRect(x, y, 2, 2);
    dots.slice(i + 1).forEach(b => {
      const d = Math.hypot(x - b.x * cv.width, y - b.y * cv.height);
      if (d < 130) { g.strokeStyle = `rgba(150,130,255,${.25 * (1 - d / 130)})`; g.beginPath(); g.moveTo(x, y); g.lineTo(b.x * cv.width, b.y * cv.height); g.stroke(); }
    });
  });
  if (!still) requestAnimationFrame(draw);
}
draw();
document.getElementById("photo").src = "assets/profile.jpg";
// remember the scroll position when opening a detail page, and restore it on Back
addEventListener("click", e => { if (e.target.closest('a[href^="detail.html"]')) sessionStorage.setItem("y", scrollY); });
addEventListener("load", () => {
  if (!sessionStorage.getItem("back")) return;
  sessionStorage.removeItem("back");
  document.querySelectorAll(".reveal").forEach(s => s.classList.add("in"));
  setTimeout(() => scrollTo({ top: +sessionStorage.getItem("y"), behavior: "instant" }), 80);
});
