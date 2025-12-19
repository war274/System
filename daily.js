// ===============================
// DAILY QUEST SYSTEM (STABLE)
// ===============================

const dailyList = document.getElementById("dailyList");
const addQuestBtn = document.getElementById("addQuestBtn");
const questCount = document.getElementById("questCount");

let dailyQuests = JSON.parse(localStorage.getItem("dailyQuests")) || [];

// -------------------------------
// Save
// -------------------------------
function saveDaily() {
  localStorage.setItem("dailyQuests", JSON.stringify(dailyQuests));
}

// -------------------------------
// Render
// -------------------------------
function renderDaily() {
  dailyList.innerHTML = "";

  dailyQuests.forEach((q, index) => {
    const div = document.createElement("div");
    div.className = "quest";
    if (q.done) div.classList.add("done");

    div.textContent = `${q.name} (+1 ${q.attr})`;

    // TAP → complete
    div.addEventListener("click", () => {
      if (q.done) return;
      q.done = true;

      player.stats[q.attr]++;
      gainXP(10);

      savePlayer();
      saveDaily();
      updateUI();
      renderDaily();
    });

    // LONG PRESS → edit
    let pressTimer;
    div.addEventListener("touchstart", () => {
      pressTimer = setTimeout(() => editQuest(index), 600);
    });
    div.addEventListener("touchend", () => clearTimeout(pressTimer));

    dailyList.appendChild(div);
  });

  questCount.textContent = `Daily Quests: ${dailyQuests.length} / 15`;
}

// -------------------------------
// Add Quest Flow (FIXED)
// -------------------------------
function addQuest() {
  if (dailyQuests.length >= 15) {
    alert("Daily quest limit reached");
    return;
  }

  const name = prompt("Enter quest (ex: Study)");
  if (!name) return;

  const attr = prompt("Attribute? (STR / AGI / INT / VIT / WILL)");
  if (!attr) return;

  const key = attr.toUpperCase();
  if (!player.stats[key]) {
    alert("Invalid attribute");
    return;
  }

  dailyQuests.push({
    name,
    attr: key,
    done: false
  });

  saveDaily();
  renderDaily();
}

// -------------------------------
// Edit Quest
// -------------------------------
function editQuest(index) {
  const choice = prompt(
    "Edit Quest:\n1 = Rename\n2 = Change Attribute\n3 = Delete\n(Anything else = Cancel)"
  );

  if (choice === "1") {
    const n = prompt("New name:");
    if (n) dailyQuests[index].name = n;
  }

  if (choice === "2") {
    const a = prompt("New attribute:");
    if (a && player.stats[a.toUpperCase()]) {
      dailyQuests[index].attr = a.toUpperCase();
    }
  }

  if (choice === "3") {
    dailyQuests.splice(index, 1);
  }

  saveDaily();
  renderDaily();
}

// -------------------------------
// Button binding (IMPORTANT)
// -------------------------------
addQuestBtn.addEventListener("click", addQuest);

// -------------------------------
renderDaily();