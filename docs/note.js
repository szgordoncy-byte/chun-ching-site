async function loadContent() {
  const response = await fetch("content.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Unable to load content.json: ${response.status}`);
  }
  return response.json();
}

function getRequestedSlug() {
  const params = new URLSearchParams(window.location.search);
  return params.get("note") || "";
}

function renderMissingNote() {
  document.title = "找不到筆記｜俊清";
  const title = document.querySelector("[data-note-title]");
  const description = document.querySelector("[data-note-description]");
  const date = document.querySelector("[data-note-date]");
  const body = document.querySelector("[data-note-body]");

  if (title) title.textContent = "找不到這篇筆記";
  if (description) description.textContent = "這篇筆記可能還沒有建立，或網址有誤。";
  if (date) date.hidden = true;
  if (body) {
    body.innerHTML = '<p><a class="text-link" href="index.html#notes">回到 Notes 列表</a></p>';
  }
}

function renderNote(note, siteTitle) {
  document.title = `${note.title}｜${siteTitle || "俊清"}`;

  const title = document.querySelector("[data-note-title]");
  const description = document.querySelector("[data-note-description]");
  const date = document.querySelector("[data-note-date]");
  const body = document.querySelector("[data-note-body]");

  if (title) title.textContent = note.title;
  if (description) description.textContent = note.description || "";
  if (date) {
    if (note.date) {
      date.textContent = note.date;
      date.dateTime = note.date;
    } else {
      date.hidden = true;
    }
  }
  if (body) {
    const paragraphs = Array.isArray(note.body) ? note.body : [];
    body.innerHTML = paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
  }

  renderComments(note);
}

function renderComments(note) {
  const box = document.querySelector(".giscus-box");
  const container = document.querySelector("[data-giscus-container]");
  if (!box || !container) return;

  box.querySelector("p")?.remove();
  container.innerHTML = "";

  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.setAttribute("data-repo", "szgordoncy-byte/chun-ching-site");
  script.setAttribute("data-repo-id", "R_kgDOTHhIkQ");
  script.setAttribute("data-category", "General");
  script.setAttribute("data-category-id", "DIC_kwDOTHhIkc4DAEyY");
  script.setAttribute("data-mapping", "specific");
  script.setAttribute("data-term", `note:${note.slug}`);
  script.setAttribute("data-strict", "0");
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-emit-metadata", "0");
  script.setAttribute("data-input-position", "bottom");
  script.setAttribute("data-theme", "light");
  script.setAttribute("data-lang", "zh-TW");

  container.appendChild(script);
}

loadContent()
  .then((content) => {
    const slug = getRequestedSlug();
    const note = content.notes?.find((item) => item.slug === slug);

    if (!note) {
      renderMissingNote();
      return;
    }

    renderNote(note, content.site?.title);
  })
  .catch((error) => {
    console.warn("Unable to load note.", error);
    renderMissingNote();
  });
