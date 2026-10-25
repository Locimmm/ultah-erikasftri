/**
 * Minimalist Editorial Birthday Calendar
 * Renders December 2026 with 6 December celebration highlight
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
      emptySlot.className = 'cal-slot empty';
      this.daysGrid.appendChild(emptySlot);
    }

    // Days 1 to 31
    for (let day = 1; day <= totalDays; day++) {
      const slot = document.createElement('div');
      slot.className = 'cal-slot';
      slot.textContent = day;

      // Special Highlight for Erika's Birthday (6 December)
      if (day === 6) {
        slot.classList.add('birthday-stamp');
        slot.setAttribute('aria-label', "Hari Ulang Tahun Erika Safitri Nurapriyanti");
      }

      this.daysGrid.appendChild(slot);
    }
  }
}

window.BirthdayCalendar = BirthdayCalendar;
