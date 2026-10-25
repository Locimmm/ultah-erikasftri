/**
 * Main Application Orchestrator
 * Coordinates Screen transitions (Screen 1 -> Screen 2 -> Screen 3),
 * Audio playback, Polaroid Lightbox, and Minigame
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Floating Sakura & Sparkle Particle Engine
  const particles = new ParticleEngine('particle-canvas');

  // 2. DOM Screens & Navigation
  const screenGame = document.getElementById('screen-game');
  const screenCelebration = document.getElementById('screen-celebration');
  const screenMemories = document.getElementById('screen-memories');

  const btnUnlockHub = document.getElementById('btn-unlock-hub');
  const btnToScreen3 = document.getElementById('btn-to-screen3');
  const btnBackToCelebration = document.getElementById('btn-back-to-celebration');

  let calendarInstance = null;
  let playerInstance = null;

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

  // 4. Transition: Screen 1 -> Screen 2 (Kalender & Player)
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

        // Initialize Player without autoplay!
        if (!playerInstance) {
          playerInstance = new SpotifyPlayer({
            nextScreenBtnId: 'btn-to-screen3'
          });
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 350);
    });
  }

  // 5. Transition: Screen 2 -> Screen 3 (Kartu Ucapan & Galeri Foto)
  if (btnToScreen3) {
    btnToScreen3.addEventListener('click', () => {
      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
        setTimeout(() => window.launchConfetti(), 400);
      }

      screenCelebration.style.opacity = '0';
      screenCelebration.style.transform = 'translateY(-12px)';

      setTimeout(() => {
        screenCelebration.classList.remove('active');
        screenMemories.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 350);
    });
  }

  // 6. Transition: Screen 3 -> Screen 2 (Kembali)
  if (btnBackToCelebration) {
    btnBackToCelebration.addEventListener('click', () => {
      screenMemories.style.opacity = '0';
      screenMemories.style.transform = 'translateY(12px)';

      setTimeout(() => {
        screenMemories.classList.remove('active');
        screenCelebration.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 350);
    });
  }

  // 7. Lightbox Modal for Polaroid Photo Viewing
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const polaroidCards = document.querySelectorAll('.polaroid-card');
  polaroidCards.forEach(card => {
    card.addEventListener('click', () => {
      const fullSrc = card.dataset.full;
      const caption = card.dataset.caption;

      if (lightboxImg) lightboxImg.src = fullSrc;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      if (lightboxModal) lightboxModal.classList.add('active');
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }
});
