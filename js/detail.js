const q = new URLSearchParams(location.search);
const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const e = internships.find(i => i[0] === q.get("e")), p = projects.find(i => i[0] === q.get("p"));
let html = `<a href="index.html#${e ? "experience" : "projects"}">← Back</a>`;
if (e) {
  const [, , role, co, dates, points, pages] = e;
  html += `<h1>${co}</h1><p>${role}, ${dates}</p>${list(points)}<h2>Certificate</h2>` + pages.map(n => {
    const src = `assets/certs/i-${String(n).padStart(2, "0")}.jpg`;
    return `<figure><img class="cert" src="${src}" alt="${co} certificate" draggable="false"></figure>`;
  }).join("");
} else if (p) {
  const [, title, , text, points, s, repo] = p;
  html += `<h1>${title}</h1><p>${text}</p><h2>Skills</h2><div class="tags">${s.map(t => `<span>${t}</span>`).join("")}</div><h2>Main points</h2>${list(points)}
  <p><a class="btn" href="${repo ? GH + "/" + repo : GH}" target="_blank">${repo ? "View code on GitHub" : "Visit my GitHub profile"}</a></p>`;
} else html += "<p>Page not found.</p>";
document.getElementById("page").innerHTML = html;

// discourage saving certificate images
addEventListener("contextmenu", e => { if (e.target.closest(".cert")) e.preventDefault(); });
