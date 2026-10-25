/**
 * Main Application Orchestrator
 * Coordinates Screen transitions, Audio playback, Particles & Minigame
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Floating Sakura & Sparkle Particle Engine
  const particles = new ParticleEngine('particle-canvas');

  // 2. DOM Elements
  const screenGame = document.getElementById('screen-game');
  const screenCelebration = document.getElementById('screen-celebration');
  const unlockBtn = document.getElementById('btn-unlock-hub');

  let calendarInstance = null;
  let playerInstance = null;

  // 3. Initialize Memory Minigame
  const game = new MemoryGame({
    gridId: 'game-grid',
    pairsId: 'pairs-counter',
    movesId: 'moves-counter',
    buttonId: 'btn-unlock-hub',
    onVictory: () => {
      console.log('Semua 16 kotak emoji berhasil dicocokkan! 🎉');
    }
  });

  // 4. Handle Unlock Button: Smooth Transition from Screen 1 -> Screen 2
  if (unlockBtn) {
    unlockBtn.addEventListener('click', () => {
      // Launch celebratory confetti burst
      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
        setTimeout(() => window.launchConfetti(), 500);
      }

      // Smooth fade transition
      screenGame.style.opacity = '0';
      screenGame.style.transform = 'translateY(-15px)';

      setTimeout(() => {
        screenGame.classList.remove('active');
        screenCelebration.classList.add('active');

        // Initialize Calendar & Countdown
        if (!calendarInstance) {
          calendarInstance = new BirthdayCalendar();
        }

        // Initialize Spotify Music Player and auto-play immediately (gesture valid!)
        if (!playerInstance) {
          playerInstance = new SpotifyPlayer();
          // Small delay for smooth entry
          setTimeout(() => {
            playerInstance.play();
          }, 400);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 400);
    });
  }

  // 5. Envelope / Love Letter Secret Modal interaction
  const letterBtn = document.getElementById('btn-open-letter');
  const letterContent = document.getElementById('letter-content');
  if (letterBtn && letterContent) {
    letterBtn.addEventListener('click', () => {
      if (letterContent.style.display === 'none' || !letterContent.style.display) {
        letterContent.style.display = 'block';
        letterBtn.textContent = 'Tutup Pesan 💌';
        if (typeof window.launchConfetti === 'function') {
          window.launchConfetti();
        }
      } else {
        letterContent.style.display = 'none';
        letterBtn.textContent = 'Buka Surat Ulang Tahun Erika 💌';
      }
    });
  }
});
