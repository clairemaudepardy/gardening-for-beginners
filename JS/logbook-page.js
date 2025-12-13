/*
This file was built using in-class tutorials
and external learning resources including:
- Instructor tutorials
- W3Schools
- MDN Web Docs

All code adapted and written for educational purposes.
*/

const grid = document.getElementById("logbook-grid");
const emptyMsg = document.getElementById("logbook-empty");

function getLogbook() {
  return JSON.parse(localStorage.getItem("logbookList") || "[]");
}

function saveLogbook(list) {
  localStorage.setItem("logbookList", JSON.stringify(list));
}

function render() {
  const list = getLogbook();
  grid.innerHTML = "";

  if (!list.length) {
    emptyMsg.style.display = "block";
    return;
  }
  emptyMsg.style.display = "none";

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "filterDiv";

    card.innerHTML = `
      <button class="remove-btn" aria-label="Remove plant">×</button>

      <a href="plant.html?plant=${item.id}">
        <img src="${item.image}" alt="${item.name}">
      </a>

      <p style="margin-top:0.75rem; font-weight:600;">${item.name}</p>

      <div class="logbook-actions">
        <button class="status-btn ${item.status === "in-progress" ? "active" : ""}" data-status="in-progress">
          In progress
        </button>
        <button class="status-btn ${item.status === "completed" ? "active" : ""}" data-status="completed">
          Completed
        </button>
      </div>
    `;

    // remove
    const removeBtn = card.querySelector(".remove-btn");
    removeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const updated = getLogbook().filter(p => p.id !== item.id);
      saveLogbook(updated);
      render();
    });

    // status buttons
    const buttons = card.querySelectorAll(".status-btn");
    buttons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const updated = getLogbook();
        const found = updated.find(p => p.id === item.id);
        if (!found) return;

        found.status = btn.dataset.status;
        saveLogbook(updated);
        render();
      });
    });

    grid.appendChild(card);
  });
}

render();
