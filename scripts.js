// ===== (Initial task ID for DOM render) ===== 
const initialTasks = [
  { id: 1,  title: "Launch Epic Career 🚀",                   description: "Create a killer Resume",                                                                 status: "todo"  },
  { id: 2,  title: "Master JavaScript 💛",                    description: "Get comfortable with the fundamentals",                                                status: "doing" },
  { id: 3,  title: "Keep on Going 🏆",                       description: "You're almost there",                                                                   status: "doing" },
  { id: 11, title: "Learn Data Structures and Algorithms 📚", description: "Study fundamental data structures and algorithms to solve coding problems efficiently",  status: "todo"  },
  { id: 12, title: "Contribute to Open Source Projects 🌐",   description: "Gain practical experience and collaborate with others in the software dev community",    status: "done"  },
  { id: 13, title: "Build Portfolio Projects 🛠️",           description: "Create a portfolio showcasing your skills and projects to potential employers",          status: "done"  },
];

/* DOM references */
const columnEls = document.getElementsByClassName("column-div");
const containers = { todo: null, doing: null, done: null };

for (let i = 0; i < columnEls.length; i++) {
  const status = columnEls[i].dataset.status; /* "todo" | "doing" | "done" */
  const wrap = columnEls[i].getElementsByClassName("tasks-container")[0];
  if (status && wrap) {
    containers[status] = wrap;
    /* clear any hard-coded cards so only JS-created cards remain */
    while (wrap.firstChild) { wrap.removeChild(wrap.firstChild); }
  }
}

/* quick id index for modal lookups */
const tasksById = {};
for (let i = 0; i < initialTasks.length; i++) {
  tasksById[initialTasks[i].id] = initialTasks[i];
}

/* helpers */
function createTaskEl(task) {
  const el = document.createElement("div");
  el.className = "task-div";
  el.innerText = task.title;
  el.dataset.id = String(task.id);
  el.addEventListener("click", function () {
    openTaskModal(task.id, el);
  });
  return el;
}

function refreshCounts() {
  for (let i = 0; i < columnEls.length; i++) {
    const header = columnEls[i].getElementsByClassName("columnHeader")[0];
    const count  = columnEls[i].getElementsByClassName("task-div").length;
    if (header) {
      const label = header.textContent.replace(/\s*\(\d+\)\s*$/, "");
      header.textContent = label + " (" + count + ")";
    }
  }
}

/* render tasks into their columns */
function renderTasks() {
  for (let i = 0; i < initialTasks.length; i++) {
    const t = initialTasks[i];
    const wrap = containers[t.status];
    if (wrap) { wrap.appendChild(createTaskEl(t)); }
  }
  refreshCounts();
}

/* modal wiring =*/
const backdrop     = document.getElementById("task-backdrop");
const modal        = document.getElementById("task-modal");
const titleInput   = document.getElementById("task-title-input");
const descInput    = document.getElementById("task-desc-input");
const statusSelect = document.getElementById("task-status-select");
const btnClose     = modal ? modal.getElementsByClassName("task-modal__close")[0] : null;
const btnSave      = document.getElementById("task-save-btn");

let activeId = null;
let lastFocused = null;

function openTaskModal(id, sourceEl) {
  const t = tasksById[id];
  if (!t) return;

  activeId = id;
  lastFocused = sourceEl || document.activeElement;

  titleInput.value   = t.title || "";
  descInput.value    = t.description || "";
  statusSelect.value = t.status || "todo";

  backdrop.hidden = false;
  modal.hidden = false;

  setTimeout(function () { titleInput.focus(); }, 0);
}

function closeTaskModal() {
  modal.hidden = true;
  backdrop.hidden = true;
  activeId = null;
  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

function findCardById(id) {
  const cards = document.getElementsByClassName("task-div");
  for (let i = 0; i < cards.length; i++) {
    if (cards[i].dataset && cards[i].dataset.id === String(id)) {
      return cards[i];
    }
  }
  return null;
}

function saveTaskFromModal() {
  if (activeId == null) return;
  const t = tasksById[activeId];
  if (!t) return;

  const newTitle  = (titleInput.value || "").trim();
  const newDesc   = (descInput.value || "").trim();
  const newStatus = statusSelect.value;

  if (newTitle) t.title = newTitle;
  t.description = newDesc;
  t.status = newStatus;

  const card = findCardById(activeId);
  if (card) {
    card.innerText = t.title;
    const targetWrap = containers[t.status];
    if (targetWrap && card.parentNode !== targetWrap) {
      targetWrap.appendChild(card);
    }
  }

  refreshCounts();
  closeTaskModal();
}

/* wire modal controls */
if (btnClose) btnClose.addEventListener("click", closeTaskModal);
if (backdrop) backdrop.addEventListener("click", closeTaskModal);
if (btnSave) btnSave.addEventListener("click", saveTaskFromModal);
document.addEventListener("keydown", function (e) {
  if (!modal.hidden && e.key === "Escape") closeTaskModal();
});

renderTasks();
