// JS/plant-page.js
// Fills plant.html with the correct info based on ?plant= in the URL
// AND saves the plant to logbook when + is clicked

/*
This file was built using in-class tutorials
and external learning resources including:
- Instructor tutorials
- W3Schools
- MDN Web Docs

All code adapted and written for educational purposes.
*/

(function () {
  // Read ?plant= from the URL
  const params = new URLSearchParams(window.location.search);
  const plantId = params.get("plant");

  // Grab elements from plant.html
  const imgEl   = document.getElementById("plant-image");
  const nameEl  = document.getElementById("plant-name");
  const descEl  = document.getElementById("plant-description");
  const waterEl = document.getElementById("plant-watering");
  const sunEl   = document.getElementById("plant-sunlight");
  const soilEl  = document.getElementById("plant-soil");
  const lifeEl  = document.getElementById("plant-lifespan");
  const toolsEl = document.getElementById("plant-tools");

  const addBtn  = document.getElementById("add-to-logbook");

  function showNotFound(message) {
    if (imgEl) imgEl.style.display = "none";
    if (nameEl) nameEl.textContent = "Plant not found";
    if (descEl) descEl.textContent = message || "We couldn't find a plant to show.";
    if (waterEl) waterEl.textContent = "";
    if (sunEl) sunEl.textContent = "";
    if (soilEl) soilEl.textContent = "";
    if (lifeEl) lifeEl.textContent = "";
    if (toolsEl) toolsEl.textContent = "";
    if (addBtn) addBtn.style.display = "none";
  }

  // If no plant ID in URL
  if (!plantId) {
    showNotFound("No plant was selected. Go back and choose a plant from the grid.");
    return;
  }

  // Find plant in PLANTS (from plant-data.js)
  const plant = Array.isArray(PLANTS) ? PLANTS.find(p => p.id === plantId) : null;

  if (!plant) {
    showNotFound("We couldn't find a plant with that link. Check your index links.");
    return;
  }

  // Fill plant info
  if (nameEl) nameEl.textContent = plant.name;
  if (descEl) descEl.textContent = plant.description;

  if (imgEl) {
    imgEl.src = plant.image;
    imgEl.alt = plant.name;
    imgEl.style.display = "block";
  }

  if (waterEl) waterEl.textContent = plant.watering;
  if (sunEl)   sunEl.textContent   = plant.sunlight;
  if (soilEl)  soilEl.textContent  = plant.soil;
  if (lifeEl)  lifeEl.textContent  = plant.lifespan;

  // Default tools text based on category
  let toolsText = "";
  if (plant.category === "flower") {
    toolsText = "Hand trowel, small watering can, gardening gloves, and a small pot or garden bed.";
  } else if (plant.category === "fruit") {
    toolsText = "Shovel, watering can or hose, compost or fertilizer, and pruning shears.";
  } else if (plant.category === "vegetable") {
    toolsText = "Hand trowel, watering can, garden gloves, and stakes or a trellis for climbing plants.";
  } else {
    toolsText = "Basic gardening tools like a trowel, watering can, and gloves are a great place to start.";
  }
  if (toolsEl) toolsEl.textContent = toolsText;

  // LOGBOOK STORAGE 

  function getLogbook() {
    return JSON.parse(localStorage.getItem("logbookList") || "[]");
  }

  function saveLogbook(list) {
    localStorage.setItem("logbookList", JSON.stringify(list));
  }

  function alreadySaved(id) {
    const list = getLogbook();
    return list.some(item => item.id === id);
  }

  // If already added, show ✓
  if (addBtn && alreadySaved(plant.id)) {
    addBtn.textContent = "✓";
    addBtn.disabled = true;
  }

  // Click + to add
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const list = getLogbook();

      // Prevent duplicates
      if (list.some(item => item.id === plant.id)) return;

      list.push({
        id: plant.id,
        name: plant.name,
        image: plant.image,
        status: "in-progress"
      });

      saveLogbook(list);

      addBtn.textContent = "✓";
      addBtn.disabled = true;
    });
  }
})();

