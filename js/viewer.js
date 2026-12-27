// "View" buttons open a document in a popup; nothing is shown on the page itself.
const view = (label, files) => `<button class="btn alt view" data-files="${files.join("|")}">${label}</button>`;
addEventListener("click", e => {
  const b = e.target.closest(".view");
  if (!b) return;
  const d = document.createElement("dialog");
  d.innerHTML = `<button class="btn" autofocus>Close</button>` + b.dataset.files.split("|").map(f => `<img class="cert" src="${f}" alt="${b.textContent}" draggable="false">`).join("");
  d.querySelector("button").onclick = () => d.close();
  d.onclose = () => d.remove();
  document.body.append(d);
  d.showModal();
});
addEventListener("contextmenu", e => { if (e.target.closest(".cert")) e.preventDefault(); });
