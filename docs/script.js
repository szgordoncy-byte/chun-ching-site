async function loadContent() {
  const response = await fetch("content.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Unable to load content.json: ${response.status}`);
  }
  return response.json();
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element && value) {
    element.textContent = value;
  }
}

function renderNow(items) {
  const container = document.querySelector('[data-section="now"]');
  if (!container || !Array.isArray(items)) return;

  const classes = ["now-card", "app-card", "note-card"];
  container.innerHTML = items
    .map(
      (item, index) => `
        <article class="card ${classes[index % classes.length]}">
          <span class="status">${item.status}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");
}

function renderProjects(items) {
  const container = document.querySelector('[data-section="projects"]');
  if (!container || !Array.isArray(items)) return;

  container.innerHTML = items
    .map(
      (item) => `
        <article class="list-item">
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
          <span class="tag">${item.status}</span>
        </article>
      `
    )
    .join("");
}

function renderNotes(items) {
  const container = document.querySelector('[data-section="notes"]');
  if (!container || !Array.isArray(items)) return;

  container.innerHTML = items
    .map(
      (item) => `
        <article class="card quiet note-preview">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <a class="text-link" href="note.html?note=${encodeURIComponent(item.slug)}">閱讀筆記</a>
        </article>
      `
    )
    .join("");
}

function renderTimeline(items) {
  const container = document.querySelector('[data-section="timeline"]');
  if (!container || !Array.isArray(items)) return;

  container.innerHTML = items
    .map((item) => {
      const datetime = item.date ? ` datetime="${item.date}"` : "";
      return `
        <li>
          <time${datetime}>${item.label}</time>
          <p>${item.description}</p>
        </li>
      `;
    })
    .join("");
}

function renderLinks(links) {
  const container = document.querySelector('[data-section="links"]');
  if (!container || !links) return;
  container.innerHTML = `<p>${links.message}</p>`;
}

loadContent()
  .then((content) => {
    document.title = content.site?.title || document.title;
    setText('[data-content="site.title"]', content.site?.title);
    setText(".lead", content.intro?.lead);
    renderNow(content.now);
    renderProjects(content.projects);
    renderNotes(content.notes);
    renderTimeline(content.timeline);
    renderLinks(content.links);
  })
  .catch((error) => {
    console.warn("Using fallback HTML content.", error);
  });
