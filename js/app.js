/**
 * Main Application Orchestrator
 * TikTok Birthday Experience Architecture
 * Screen 1 (Minigame 16 Cards) -> Screen 2 (Envelope Tap-to-Open -> Full Journey)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Floating Petals & Twinkling Starlight
  const particles = new ParticleEngine('particle-canvas');

  // 2. DOM Screens & Elements
  const screenGame = document.getElementById('screen-game');
  const screenCelebration = document.getElementById('screen-celebration');
  const screenCake = document.getElementById('screen-cake');

  const btnUnlockHub = document.getElementById('btn-unlock-hub');
  const envelopeStage = document.getElementById('envelope-stage');
  const envelopeBox = document.getElementById('envelope-box');
  const celebrationJourney = document.getElementById('celebration-journey');

  // Birthday Cake unlock & navigation elements
  const btnToCake = document.getElementById('btn-to-cake');
  const calLockHint = document.getElementById('cal-lock-hint');
  const btnScrollTopUnlocked = document.getElementById('btn-scroll-top-unlocked');
  const btnBackToCelebration = document.getElementById('btn-back-to-celebration');

  let calendarInstance = null;
  let playerInstance = null;
  let isCakeUnlocked = false;

  // 3. Initialize Memory Minigame (Screen 1)
  const game = new MemoryGame({
    gridId: 'game-grid',
    pairsId: 'pairs-counter',
    movesId: 'moves-counter',
    buttonId: 'btn-unlock-hub',
    onVictory: () => {
      console.log('Semua 16 kotak emoji berhasil dicocokkan! 🎉');
    }
  });

  // 4. Transition: Screen 1 -> Screen 2 (Envelope Intro)
  if (btnUnlockHub) {
    btnUnlockHub.addEventListener('click', () => {
      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }

      screenGame.style.opacity = '0';
      screenGame.style.transform = 'translateY(-12px)';

      setTimeout(() => {
        screenGame.classList.remove('active');
        screenCelebration.classList.add('active');

        // Initialize Calendar
        if (!calendarInstance) {
          calendarInstance = new BirthdayCalendar();
        }

        // Initialize Spotify Player (Manual play, auto-loop enabled)
        if (!playerInstance) {
          playerInstance = new SpotifyPlayer();
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 350);
    });
  }

  // 5. Envelope Opening Interaction (Tap to Open as seen in TikTok)
  if (envelopeStage && envelopeBox) {
    envelopeStage.addEventListener('click', () => {
      if (envelopeBox.classList.contains('opened')) return;

      // Animate envelope opening
      envelopeBox.classList.add('opened');

      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
        setTimeout(() => window.launchConfetti(), 350);
      }

      // Smooth reveal of full continuous celebration journey
      setTimeout(() => {
        envelopeStage.style.opacity = '0';
        envelopeStage.style.transform = 'scale(0.95)';

        setTimeout(() => {
          envelopeStage.style.display = 'none';
          if (celebrationJourney) {
            celebrationJourney.classList.add('visible');
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 400);
      }, 650);
    });
  }

  // 6. Unlock Cake Bakery Button Mechanism
  function unlockCakeButton() {
    if (isCakeUnlocked || !btnToCake) return;
    isCakeUnlocked = true;

    btnToCake.disabled = false;
    btnToCake.classList.remove('btn-locked');
    btnToCake.classList.add('btn-unlocked');
    btnToCake.innerHTML = `
      <span>Masuk ke Dapur Kue Erika 🎂</span>
      <svg class="btn-star-svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M12 2l2.4 7.4h7.6l-6.1 4.5 2.3 7.1-6.2-4.5-6.2 4.5 2.3-7.1-6.1-4.5h7.6z"/>
      </svg>
    `;

    if (calLockHint) {
      calLockHint.textContent = 'Resep rahasia terbuka! Yuk bikin kue ulang tahun untuk Erika sekarang 🍰✨';
      calLockHint.classList.add('unlocked');
    }
  }

  // Detect when user reaches bottom of celebration journey
  window.addEventListener('scroll', () => {
    if (!celebrationJourney || !celebrationJourney.classList.contains('visible') || isCakeUnlocked) return;

    // Check if scrolled near the bottom of document
    const scrollPos = window.innerHeight + window.scrollY;
    const threshold = document.documentElement.scrollHeight - 150;

    if (scrollPos >= threshold) {
      unlockCakeButton();
    }
  });

  // Bottom "Kembali ke Atas & Bikin Kue Spesial" Button Click
  if (btnScrollTopUnlocked) {
    btnScrollTopUnlocked.addEventListener('click', () => {
      unlockCakeButton();

      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }

      // Smooth scroll back to the button under the calendar
      if (btnToCake) {
        btnToCake.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // 7. Transition: Screen 2 -> Screen 3 (Birthday Cake Bakery Game)
  if (btnToCake) {
    btnToCake.addEventListener('click', () => {
      if (!isCakeUnlocked) return;

      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }

      screenCelebration.style.opacity = '0';
      screenCelebration.style.transform = 'translateY(-12px)';

      setTimeout(() => {
        screenCelebration.classList.remove('active');
        screenCake.classList.add('active');
        screenCake.style.opacity = '1';
        screenCake.style.transform = 'translateY(0)';

        // Initialize or re-render Birthday Cake Game
        if (!window.cakeGameInstance) {
          window.cakeGameInstance = new BirthdayCakeGame();
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 350);
    });
  }

  // 8. Transition: Screen 3 -> Screen 2 (Kembali ke Halaman Sebelumnya)
  if (btnBackToCelebration) {
    btnBackToCelebration.addEventListener('click', () => {
      screenCake.style.opacity = '0';
      screenCake.style.transform = 'translateY(12px)';

      setTimeout(() => {
        screenCake.classList.remove('active');
        screenCelebration.classList.add('active');
        screenCelebration.style.opacity = '1';
        screenCelebration.style.transform = 'translateY(0)';

        if (btnToCake) {
          btnToCake.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 350);
    });
  }
});
