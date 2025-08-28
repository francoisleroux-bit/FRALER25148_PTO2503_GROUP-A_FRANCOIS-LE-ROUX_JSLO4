# Kanban Task Board (HTML / CSS / JavaScript)

Tasks are loaded from a small JavaScript array and shown in the correct column (To Do / Doing / Done).
Click a task to open a simple edit modal.

---

## What you get

* **Dynamic tasks** (no hard-coded cards in HTML)
* **Auto placement** by `status` → todo / doing / done
* **Edit modal** (title, description, status)
* **Live updates** (card text, column move, counts refresh)
* **Responsive**: mobile/tablet friendly
* **Plain JS**: simple DOM APIs (`getElementById`, `createElement`, `appendChild`, `addEventListener`)

---

## Files

* `index.html` – layout (sidebar, header, 3 empty columns) + hidden modal
* `styles.css` – styles for columns, cards, modal, and responsiveness
* `scripts.js` – renders tasks, opens/saves modal, moves cards, updates counts
* `assets/` – icons (e.g., `logo-light.svg`, and `Group 45.png`)

---

## How it works

1. `initialTasks` in `scripts.js` is the **source of truth**:

   * Each task has `{ id, title, description, status }`.
   * `status` must be one of: `"todo"`, `"doing"`, `"done"`.
2. On load, the script:

   * Finds each column’s `.tasks-container` and clears it.
   * Creates a `.task-div` for every task and appends it to the matching column.
   * Updates headers to show counts like `TODO (n)`.
3. Clicking a task opens the modal with that task’s data.

4. Saving:
   * Updates the task object in memory.
   * Updates the card text.
   * Moves the card if the status changed.
   * Refreshes the column counts.

---

## Modal details

* Size: **600 × 415**
* Border radius: **6px**
* Centered with a dim (non-blurred) backdrop
* Close via **Save**, **X**, **Esc**, or clicking the backdrop

---

## Accessibility

* **Esc** closes the modal.
* Focus returns to the previously focused element when the modal closes.

---
