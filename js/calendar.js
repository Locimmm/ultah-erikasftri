/**
 * Minimalist Editorial Birthday Calendar
 * Highlights 6 December 2026 accurately with live countdown
 */

class BirthdayCalendar {
  constructor(options = {}) {
    this.daysGrid = document.getElementById(options.gridId || 'calendar-days');
    this.daysEl = document.getElementById(options.daysElId || 'cd-days');
    this.hoursEl = document.getElementById(options.hoursElId || 'cd-hours');
    this.minutesEl = document.getElementById(options.minutesElId || 'cd-minutes');
    this.secondsEl = document.getElementById(options.secondsElId || 'cd-seconds');

    // Target birthday: 6 December 2026, 00:00:00 WIB
    this.targetDate = new Date(2026, 11, 6, 0, 0, 0);

    this.init();
  }

  init() {
    this.renderMonth(2026, 11); // 11 = December
    this.startCountdown();
  }

  renderMonth(year, month) {
    if (!this.daysGrid) return;
    this.daysGrid.innerHTML = '';

    const firstDayIndex = new Date(year, month, 1).getDay(); // Sunday = 0
    const totalDays = new Date(year, month + 1, 0).getDate(); // 31 days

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

  startCountdown() {
    const tick = () => {
      const now = new Date().getTime();
      const difference = this.targetDate.getTime() - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        if (this.daysEl) this.daysEl.textContent = String(days).padStart(2, '0');
        if (this.hoursEl) this.hoursEl.textContent = String(hours).padStart(2, '0');
        if (this.minutesEl) this.minutesEl.textContent = String(minutes).padStart(2, '0');
        if (this.secondsEl) this.secondsEl.textContent = String(seconds).padStart(2, '0');
      } else {
        if (this.daysEl) this.daysEl.textContent = '00';
        if (this.hoursEl) this.hoursEl.textContent = '00';
        if (this.minutesEl) this.minutesEl.textContent = '00';
        if (this.secondsEl) this.secondsEl.textContent = '00';

        const caption = document.querySelector('.calendar-event-caption');
        if (caption) {
          caption.textContent = 'Hari ini hari bahagiamu, Erika! Selamat Ulang Tahun!';
        }
      }
    };

    tick();
    setInterval(tick, 1000);
  }
}

window.BirthdayCalendar = BirthdayCalendar;
