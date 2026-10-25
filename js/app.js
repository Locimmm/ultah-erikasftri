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
  const btnUnlockHub = document.getElementById('btn-unlock-hub');

  const envelopeStage = document.getElementById('envelope-stage');
  const envelopeBox = document.getElementById('envelope-box');
  const celebrationJourney = document.getElementById('celebration-journey');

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
});
