/**
 * Interactive Birthday Calendar & Countdown Engine
 * Accurately renders December 2026 with 6th December Celebration Highlight
 */

class BirthdayCalendar {
  constructor(options = {}) {
    this.daysGrid = document.getElementById(options.gridId || 'calendar-days');
    this.daysEl = document.getElementById(options.daysElId || 'cd-days');
    this.hoursEl = document.getElementById(options.hoursElId || 'cd-hours');
    this.minutesEl = document.getElementById(options.minutesElId || 'cd-minutes');
    this.secondsEl = document.getElementById(options.secondsElId || 'cd-seconds');

    // Target birthday: 6 December 2026, 00:00:00 WIB (Local Time)
    this.targetDate = new Date(2026, 11, 6, 0, 0, 0);

    this.init();
  }

  init() {
    this.renderMonth(2026, 11); // 11 is December (0-indexed)
    this.startCountdown();
  }

  renderMonth(year, month) {
    if (!this.daysGrid) return;
    this.daysGrid.innerHTML = '';

    // First day of month & total days in December
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
    const totalDays = new Date(year, month + 1, 0).getDate(); // 31 days in Dec

    // Empty offset slots before the 1st
    for (let i = 0; i < firstDayIndex; i++) {
      const emptySlot = document.createElement('div');
      emptySlot.className = 'cal-day empty';
      this.daysGrid.appendChild(emptySlot);
    }

    // Days 1 through 31
    for (let day = 1; day <= totalDays; day++) {
      const dayEl = document.createElement('div');
      dayEl.className = 'cal-day';
      dayEl.textContent = day;

      // Special highlight for 6 December
      if (day === 6) {
        dayEl.classList.add('birthday');
        dayEl.title = "Ulang Tahun Erika Safitri Nurapriyanti 🎂";
      }

      this.daysGrid.appendChild(dayEl);
    }
  }

  startCountdown() {
    const update = () => {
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
        // It's her birthday or after!
        if (this.daysEl) this.daysEl.textContent = '00';
        if (this.hoursEl) this.hoursEl.textContent = '00';
        if (this.minutesEl) this.minutesEl.textContent = '00';
        if (this.secondsEl) this.secondsEl.textContent = '00';

        const caption = document.querySelector('.birthday-caption-pill');
        if (caption) {
          caption.innerHTML = '🎉 Selamat Ulang Tahun, Erika Safitri Nurapriyanti! 🌸';
        }
      }
    };

    update();
    setInterval(update, 1000);
  }
}

window.BirthdayCalendar = BirthdayCalendar;
