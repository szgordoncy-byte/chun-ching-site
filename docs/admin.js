const templates = {
  now: {
    status: "進行中",
    title: "新的項目",
    description: "一句話描述。"
  },
  projects: {
    status: "已完成",
    title: "新的作品",
    description: "一句話描述。"
  },
  notes: {
    slug: "new-note",
    title: "新的筆記",
    date: "",
    description: "一句話摘要。",
    body: ["第一段內容。"]
  },
  timeline: {
    date: "",
    label: "日期待補",
    description: "更新內容。"
  }
};

const fields = {
  now: [
    ["status", "狀態", "input"],
    ["title", "標題", "input"],
    ["description", "一句話", "textarea"]
  ],
  projects: [
    ["status", "狀態", "input"],
    ["title", "專案名稱", "input"],
    ["description", "一句話", "textarea"]
  ],
  notes: [
    ["slug", "網址代號", "input"],
    ["title", "筆記標題", "input"],
    ["date", "日期", "input"],
    ["description", "一句話", "textarea"],
    ["body", "內文段落", "textarea"]
  ],
  timeline: [
    ["date", "日期", "input"],
    ["label", "顯示文字", "input"],
    ["description", "更新內容", "textarea"]
  ]
};

let content = null;

async function loadContent() {
  const response = await fetch("content.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Unable to load content.json: ${response.status}`);
  }
  return response.json();
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getPath(path) {
  return path.split(".").reduce((value, key) => value?.[key], content);
}

function setPath(path, value) {
  const parts = path.split(".");
  const last = parts.pop();
  const target = parts.reduce((object, key) => object[key], content);
  target[last] = value;
}

function bodyToText(value) {
  return Array.isArray(value) ? value.join("\n\n") : "";
}

function textToBody(value) {
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function createField({ label, value, onInput, multiline = false }) {
  const wrapper = document.createElement("label");
  wrapper.textContent = label;

  const field = document.createElement(multiline ? "textarea" : "input");
  if (multiline) field.rows = 3;
  if (!multiline) field.type = "text";
  field.value = value || "";
  field.addEventListener("input", () => onInput(field.value));

  wrapper.appendChild(field);
  return wrapper;
}

function renderBaseFields() {
  document.querySelectorAll("[data-field]").forEach((field) => {
    field.value = getPath(field.dataset.field) || "";
    field.addEventListener("input", () => {
      setPath(field.dataset.field, field.value);
      updateOutput();
    });
  });
}

function renderList(name) {
  const container = document.querySelector(`[data-list="${name}"]`);
  if (!container) return;

  container.innerHTML = "";
  const items = content[name] || [];

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "admin-item";

    const header = document.createElement("div");
    header.className = "admin-item-heading";

    const title = document.createElement("h3");
    title.textContent = item.title || item.label || `項目 ${index + 1}`;

    const remove = document.createElement("button");
    remove.className = "admin-button danger";
    remove.type = "button";
    remove.textContent = "刪除";
    remove.addEventListener("click", () => {
      content[name].splice(index, 1);
      renderAllLists();
      updateOutput();
    });

    header.append(title, remove);
    card.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "admin-grid";

    fields[name].forEach(([key, label, type]) => {
      const multiline = type === "textarea";
      const value = key === "body" ? bodyToText(item[key]) : item[key];
      const field = createField({
        label,
        value,
        multiline,
        onInput: (nextValue) => {
          item[key] = key === "body" ? textToBody(nextValue) : nextValue;
          title.textContent = item.title || item.label || `項目 ${index + 1}`;
          updateOutput();
        }
      });

      if (key === "body") {
        field.classList.add("wide");
        field.querySelector("textarea").rows = 6;
      }
      grid.appendChild(field);
    });

    card.appendChild(grid);
    container.appendChild(card);
  });
}

function renderAllLists() {
  ["now", "projects", "notes", "timeline"].forEach(renderList);
}

function updateOutput() {
  const output = document.querySelector("[data-json-output]");
  if (!output || !content) return;
  output.value = `${JSON.stringify(content, null, 2)}\n`;
}

function setStatus(message) {
  const status = document.querySelector("[data-admin-status]");
  if (status) status.textContent = message;
}

function downloadContent() {
  const blob = new Blob([`${JSON.stringify(content, null, 2)}\n`], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "content.json";
  link.click();
  URL.revokeObjectURL(url);
  setStatus("已下載 content.json。請用它更新 GitHub 的 docs/content.json。");
}

async function copyContent() {
  const output = document.querySelector("[data-json-output]");
  if (!output) return;

  await navigator.clipboard.writeText(output.value);
  setStatus("已複製 JSON。請貼到 GitHub 的 docs/content.json。");
}

function setupActions(originalContent) {
  document.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", () => {
      const list = button.dataset.add;
      content[list].push(clone(templates[list]));
      renderList(list);
      updateOutput();
    });
  });

  document.querySelector('[data-action="reset"]')?.addEventListener("click", () => {
    content = clone(originalContent);
    renderBaseFields();
    renderAllLists();
    updateOutput();
    setStatus("已重新載入目前網站內容。");
  });

  document.querySelector('[data-action="download"]')?.addEventListener("click", downloadContent);
  document.querySelector('[data-action="copy"]')?.addEventListener("click", () => {
    copyContent().catch(() => {
      setStatus("瀏覽器不允許自動複製，請直接選取下方 JSON 複製。");
    });
  });
}

loadContent()
  .then((loadedContent) => {
    const originalContent = clone(loadedContent);
    content = clone(loadedContent);
    renderBaseFields();
    renderAllLists();
    updateOutput();
    setupActions(originalContent);
  })
  .catch((error) => {
    console.warn("Unable to load admin content.", error);
    setStatus("無法載入 content.json，請確認網站檔案是否完整。");
  });
