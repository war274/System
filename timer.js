function updateTimer() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24,0,0,0);

  const diff = midnight - now;
  const h = Math.floor(diff/3600000);
  const m = Math.floor(diff%3600000/60000);
  const s = Math.floor(diff%60000/1000);

  resetTimer.textContent = `${h}h ${m}m ${s}s`;

  if (diff <= 0) applyPenalty();
}

function applyPenalty() {
  dailyQuests.forEach(q => player.stats[q.attr]--);
  dailyQuests = [];
  updateUI();
}

setInterval(updateTimer,1000);
updateTimer();