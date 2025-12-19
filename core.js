/* ===============================
   PLAYER CORE (PERSISTENT)
================================ */

const defaultPlayer = {
  level: 1,
  xp: 0,
  stats: {
    str: 10,
    agi: 10,
    int: 10,
    vit: 10,
    will: 10
  }
};

// ✅ LOAD SAVED PLAYER OR CREATE ONCE
let player = JSON.parse(localStorage.getItem("player")) || structuredClone(defaultPlayer);

// ===============================
// SAVE PLAYER (ONLY WHEN CHANGED)
// ===============================
function savePlayer() {
  localStorage.setItem("player", JSON.stringify(player));
}

// ===============================
// XP / LEVEL SYSTEM
// ===============================
function xpNeeded(level) {
  return Math.floor(100 + level * level * 1.2);
}

function gainXP(amount) {
  player.xp += amount;

  while (player.xp >= xpNeeded(player.level)) {
    player.xp -= xpNeeded(player.level);
    player.level++;
  }

  savePlayer();
  updateUI();
}

// ===============================
// TITLE SYSTEM (LOCKED)
// ===============================
function getTitle(level) {
  if (level >= 150) return "Grim Reaper";
  if (level >= 100) return "Shadow Monarch";
  if (level >= 71) return "Monarch Candidate";
  if (level >= 50) return "S Rank Hunter";
  if (level >= 30) return "Awakened";
  return "Unawakened";
}

/* ===============================
   LEVEL-BASED GLOW (VISUAL ONLY)
================================ */

function applyLevelGlow(level) {
  const root = document.documentElement;
  let color = "rgba(120,180,255,0.6)";
  let permanent = false;

  if (level >= 150) {
    color = "rgba(200,20,20,0.95)"; // Grim Reaper
    permanent = true;
  } else if (level >= 100) {
    color = "rgba(60,0,120,0.9)"; // Shadow Monarch
  } else if (level >= 71) {
    color = "rgba(120,40,200,0.8)";
  } else if (level >= 50) {
    color = "rgba(220,170,40,0.8)";
  } else if (level >= 30) {
    color = "rgba(160,80,255,0.7)";
  } else if (level >= 10) {
    color = "rgba(0,200,255,0.6)";
  }

  root.style.setProperty("--glow-color", color);

  document.querySelectorAll(".glow, .glow-permanent").forEach(el => {
    el.classList.remove("glow-permanent");
    if (permanent) el.classList.add("glow-permanent");
  });
}