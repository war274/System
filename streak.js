function renderStreakCalendar() {
  const calendar = document.getElementById("streakCalendar");
  calendar.innerHTML = "";

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const streaks = JSON.parse(localStorage.getItem("dailyStreaks") || "{}");

  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${year}-${month + 1}-${day}`;
    const cell = document.createElement("div");
    cell.className = "calendar-day";
    cell.textContent = day;

    if (streaks[dateKey]) {
      cell.classList.add("completed");
    }

    calendar.appendChild(cell);
  }
}