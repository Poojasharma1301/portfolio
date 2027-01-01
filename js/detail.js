const q = new URLSearchParams(location.search);
const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const card = (h, body) => `<article><h3>${h}</h3>${body}</article>`;
const e = internships.find(i => i[0] === q.get("e")), p = projects.find(i => i[0] === q.get("p"));
let html = `<a href="index.html#${e ? "experience" : "projects"}">← Back</a>`;
if (e) {
  const [id, , role, co, dates, points] = e;
  const d = docs[id] || [];
  html += `<h1>${co}</h1><p>${role}, ${dates}</p>` + card("What I did", list(points)) +
    card("Certificates and letters", d.map(([label, files]) => `<div class="doc"><span>${label} from ${co}</span>${view("View", files)}</div>`).join(""));
} else if (p) {
  const [id, title, , text, points, s, repo] = p;
  html += `<h1>${title}</h1><p>${text}</p>` + (details[id] || [["Main points", points]]).map(([h, items]) => card(h, list(items))).join("") +
    card("Skills", `<div class="tags">${s.map(t => `<span>${t}</span>`).join("")}</div>`) +
    `<p><a class="btn" href="${repo ? GH + "/" + repo : GH}" target="_blank" rel="noopener noreferrer">${repo ? "View code on GitHub" : "Visit my GitHub profile"}</a></p>`;
} else html += "<p>Page not found.</p>";
document.getElementById("page").innerHTML = html;

document.title = (e ? e[3] : p ? p[1] : "Page not found") + " | Pooja Sharma";
document.querySelector("#page > a").onclick = () => sessionStorage.setItem("back", "1");
