/* ===============================
   AVATAR (PERSISTENT)
================================ */

const avatarImg = document.getElementById("avatarImage");
const avatarInput = document.getElementById("avatarInput");

// Click avatar to open gallery
avatarImg.onclick = () => avatarInput.click();

// Load saved avatar on app start
const savedAvatar = localStorage.getItem("playerAvatar");
if (savedAvatar) {
  avatarImg.src = savedAvatar;
}

// Handle avatar upload
avatarInput.onchange = e => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    avatarImg.src = reader.result;

    // ✅ SAVE AVATAR PERMANENTLY
    localStorage.setItem("playerAvatar", reader.result);
  };
  reader.readAsDataURL(file);
};

/* ===============================
   UI UPDATE
================================ */

function updateUI() {
  // Level text
  levelText.textContent = player.level;
  levelCenter.textContent = player.level;

  // XP ring
  const need = xpNeeded(player.level);
  xpText.textContent = `XP ${player.xp} / ${need}`;
  const percent = player.xp / need;
  xpRing.style.strokeDashoffset = 502 - percent * 502;

  // Title
  const title = getTitle(player.level);
  playerTitle.textContent = title;
  titleMeta.textContent = title;

  // Stats
  for (let k in player.stats) {
    document.getElementById(k + "Val").textContent = player.stats[k];
    document.getElementById(k + "Bar").style.width =
      (player.stats[k] / 50 * 100) + "%";
  }

  // Glow by level
  applyLevelGlow(player.level);
}

// Initial render
updateUI();