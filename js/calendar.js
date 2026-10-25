/**
 * TikTok Style Calendar Generator
 * Populates December 2026 with 6th December marked as White Heart
 */

class BirthdayCalendar {
  constructor(options = {}) {
    this.daysGrid = document.getElementById(options.gridId || 'calendar-days');
    this.init();
  }

  init() {
    this.renderMonth(2026, 11); // 11 = December
  }

  renderMonth(year, month) {
    if (!this.daysGrid) return;
    this.daysGrid.innerHTML = '';

    const firstDayIndex = new Date(year, month, 1).getDay(); // Sunday = 0
    const totalDays = new Date(year, month + 1, 0).getDate(); // 31 days in Dec

    // Offset slots for days before 1st Dec
    for (let i = 0; i < firstDayIndex; i++) {
      const emptySlot = document.createElement('div');
      emptySlot.className = 'cal-day-cell empty';
      this.daysGrid.appendChild(emptySlot);
    }

    // Days 1 to 31
    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell';
      cell.textContent = day;

      // Day 6 marked with Heart Badge (🤍 6)
      if (day === 6) {
        cell.classList.add('birthday-heart');
        cell.setAttribute('title', "Erika's Birthday (6 Desember)");
      }

      this.daysGrid.appendChild(cell);
    }
  }
}

window.BirthdayCalendar = BirthdayCalendar;
