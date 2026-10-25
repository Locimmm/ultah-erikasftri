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
  const screenRoblox = document.getElementById('screen-roblox');

  const btnUnlockHub = document.getElementById('btn-unlock-hub');
  const envelopeStage = document.getElementById('envelope-stage');
  const envelopeBox = document.getElementById('envelope-box');
  const celebrationJourney = document.getElementById('celebration-journey');

  // Roblox unlock & navigation elements
  const btnToRoblox = document.getElementById('btn-to-roblox');
  const calLockHint = document.getElementById('cal-lock-hint');
  const btnScrollTopUnlocked = document.getElementById('btn-scroll-top-unlocked');
  const btnBackToCelebration = document.getElementById('btn-back-to-celebration');
  const robloxMainVideo = document.getElementById('roblox-main-video');

  let calendarInstance = null;
  let playerInstance = null;
  let isRobloxUnlocked = false;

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

  // 6. Unlock Roblox Button Mechanism
  function unlockRobloxButton() {
    if (isRobloxUnlocked || !btnToRoblox) return;
    isRobloxUnlocked = true;

    btnToRoblox.disabled = false;
    btnToRoblox.classList.remove('btn-locked');
    btnToRoblox.classList.add('btn-unlocked');
    btnToRoblox.innerHTML = `
      <span>Buka Momen Mabar Roblox</span>
      <svg class="btn-star-svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M12 2l2.4 7.4h7.6l-6.1 4.5 2.3 7.1-6.2-4.5-6.2 4.5 2.3-7.1-6.1-4.5h7.6z"/>
      </svg>
    `;

    if (calLockHint) {
      calLockHint.textContent = 'Kunci terbuka! Silakan klik tombol di atas untuk membuka momen Roblox ✨';
      calLockHint.classList.add('unlocked');
    }
  }

  // Detect when user reaches bottom of celebration journey
  window.addEventListener('scroll', () => {
    if (!celebrationJourney || !celebrationJourney.classList.contains('visible') || isRobloxUnlocked) return;

    // Check if scrolled near the bottom of document
    const scrollPos = window.innerHeight + window.scrollY;
    const threshold = document.documentElement.scrollHeight - 150;

    if (scrollPos >= threshold) {
      unlockRobloxButton();
    }
  });

  // Bottom "Kembali ke Atas & Buka Momen Roblox" Button Click
  if (btnScrollTopUnlocked) {
    btnScrollTopUnlocked.addEventListener('click', () => {
      unlockRobloxButton();

      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }

      // Smooth scroll back to the button under the calendar
      if (btnToRoblox) {
        btnToRoblox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // 7. Transition: Screen 2 -> Screen 3 (Roblox Moments)
  if (btnToRoblox) {
    btnToRoblox.addEventListener('click', () => {
      if (!isRobloxUnlocked) return;

      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }

      screenCelebration.style.opacity = '0';
      screenCelebration.style.transform = 'translateY(-12px)';

      setTimeout(() => {
        screenCelebration.classList.remove('active');
        screenRoblox.classList.add('active');
        screenRoblox.style.opacity = '1';
        screenRoblox.style.transform = 'translateY(0)';

        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 350);
    });
  }

  // 8. Transition: Screen 3 -> Screen 2 (Kembali ke Halaman Sebelumnya)
  if (btnBackToCelebration) {
    btnBackToCelebration.addEventListener('click', () => {
      if (robloxMainVideo && !robloxMainVideo.paused) {
        robloxMainVideo.pause();
      }

      screenRoblox.style.opacity = '0';
      screenRoblox.style.transform = 'translateY(12px)';

      setTimeout(() => {
        screenRoblox.classList.remove('active');
        screenCelebration.classList.add('active');
        screenCelebration.style.opacity = '1';
        screenCelebration.style.transform = 'translateY(0)';

        if (btnToRoblox) {
          btnToRoblox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 350);
    });
  }
});
