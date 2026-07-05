function iconFor(url){
  if(url.includes("github.com")) return "ti-brand-github";
  return "ti-external-link";
}

function renderChips(){
  const nav = document.getElementById("chips");
  nav.innerHTML = TOOLKIT.map(cat =>
    `<a class="chip" href="#${cat.id}"><span class="code">${cat.code}</span>${cat.label}</a>`
  ).join("");
}

function renderCategories(filter){
  const root = document.getElementById("categories");
  const q = (filter || "").trim().toLowerCase();
  let anyResults = false;
  let html = "";

  TOOLKIT.forEach(cat => {
    const tools = cat.tools.filter(t => {
      if(!q) return true;
      return (t.name + " " + t.note + " " + cat.label).toLowerCase().includes(q);
    });
    if(tools.length === 0) return;
    anyResults = true;
    html += `
      <section class="category" id="${cat.id}">
        <div class="category-head">
          <span class="code">${cat.code}</span>
          <h2>${cat.label}</h2>
          <span class="count">${tools.length} source${tools.length === 1 ? "" : "s"}</span>
        </div>
        <div class="card-grid">
          ${tools.map(t => `
            <a class="tool-card" href="${t.url}" target="_blank" rel="noopener">
              <span class="name">${t.name}<i class="ti ${iconFor(t.url)}" aria-hidden="true"></i></span>
              <span class="note">${t.note}</span>
            </a>
          `).join("")}
        </div>
      </section>
    `;
  });

  root.innerHTML = anyResults ? html : `<p class="no-results">No sources match "${filter}".</p>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderChips();
  renderCategories("");
  document.getElementById("search").addEventListener("input", (e) => {
    renderCategories(e.target.value);
  });
});
