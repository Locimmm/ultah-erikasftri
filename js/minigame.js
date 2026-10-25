/**
 * Memory Match Minigame (16 Cards / 8 Pairs)
 * Touch-optimized, Fisher-Yates shuffle, responsive locked/unlocked button states
 */

class MemoryGame {
  constructor(options = {}) {
    this.gridElement = document.getElementById(options.gridId || 'game-grid');
    this.pairsDisplay = document.getElementById(options.pairsId || 'pairs-counter');
    this.movesDisplay = document.getElementById(options.movesId || 'moves-counter');
    this.unlockBtn = document.getElementById(options.buttonId || 'btn-unlock-hub');
    this.onVictory = options.onVictory || null;

    // 8 distinct aesthetic & sweet emojis
    this.emojis = ['🌸', '🎂', '🍓', '🎀', '💖', '🧸', '🌷', '🧁'];

    this.cards = [];
    this.hasFlippedCard = false;
    this.lockBoard = false;
    this.firstCard = null;
    this.secondCard = null;
    this.matchedPairs = 0;
    this.totalPairs = this.emojis.length; // 8 pairs = 16 cards
    this.moves = 0;

    this.init();
  }

  init() {
    this.resetState();
    this.renderBoard();
  }

  resetState() {
    this.hasFlippedCard = false;
    this.lockBoard = false;
    this.firstCard = null;
    this.secondCard = null;
    this.matchedPairs = 0;
    this.moves = 0;
    this.updateCounters();

    // Lock button before completion
    if (this.unlockBtn) {
      this.unlockBtn.disabled = true;
      this.unlockBtn.classList.remove('btn-unlocked');
      this.unlockBtn.classList.add('btn-locked');
      this.unlockBtn.innerHTML = `<span>Buka Halaman Selanjutnya (0/${this.totalPairs})</span> <span>🔒</span>`;
    }
  }

  // Fisher-Yates Shuffle
  shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  renderBoard() {
    if (!this.gridElement) return;
    this.gridElement.innerHTML = '';

    const deck = this.shuffle([...this.emojis, ...this.emojis]);

    deck.forEach((emoji, index) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.emoji = emoji;
      card.dataset.index = index;

      card.innerHTML = `
        <div class="card-face card-front"></div>
        <div class="card-face card-back">${emoji}</div>
      `;

      card.addEventListener('click', () => this.flipCard(card));
      this.gridElement.appendChild(card);
    });
  }

  flipCard(card) {
    if (this.lockBoard) return;
    if (card === this.firstCard) return;
    if (card.classList.contains('matched') || card.classList.contains('flipped')) return;

    card.classList.add('flipped');

    if (!this.hasFlippedCard) {
      // First card opened
      this.hasFlippedCard = true;
      this.firstCard = card;
      return;
    }

    // Second card opened
    this.secondCard = card;
    this.moves++;
    this.updateCounters();
    this.checkMatch();
  }

  checkMatch() {
    const isMatch = this.firstCard.dataset.emoji === this.secondCard.dataset.emoji;

    if (isMatch) {
      this.disableCards();
    } else {
      this.unflipCards();
    }
  }

  disableCards() {
    this.firstCard.classList.add('matched');
    this.secondCard.classList.add('matched');

    this.matchedPairs++;
    this.updateCounters();

    this.resetBoard();

    // Check if game complete (all 8 pairs = 16 cards matched)
    if (this.matchedPairs === this.totalPairs) {
      this.handleGameComplete();
    }
  }

  unflipCards() {
    this.lockBoard = true;

    // Gentle shake animation on mismatch
    this.firstCard.classList.add('shake');
    this.secondCard.classList.add('shake');

    setTimeout(() => {
      if (this.firstCard && this.secondCard) {
        this.firstCard.classList.remove('shake', 'flipped');
        this.secondCard.classList.remove('shake', 'flipped');
        this.resetBoard();
      }
    }, 700);
  }

  resetBoard() {
    [this.hasFlippedCard, this.lockBoard] = [false, false];
    [this.firstCard, this.secondCard] = [null, null];
  }

  updateCounters() {
    if (this.pairsDisplay) {
      this.pairsDisplay.textContent = `${this.matchedPairs} / ${this.totalPairs} Terbuka`;
    }
    if (this.movesDisplay) {
      this.movesDisplay.textContent = `${this.moves} Langkah`;
    }

    // Update progress inside locked button
    if (this.unlockBtn && this.matchedPairs < this.totalPairs) {
      this.unlockBtn.innerHTML = `<span>Buka Halaman Selanjutnya (${this.matchedPairs}/${this.totalPairs})</span> <span>🔒</span>`;
    }
  }

  handleGameComplete() {
    if (typeof window.launchConfetti === 'function') {
      window.launchConfetti();
      setTimeout(() => window.launchConfetti(), 400);
    }

    // Unlock button to active strawberry rose
    if (this.unlockBtn) {
      this.unlockBtn.disabled = false;
      this.unlockBtn.classList.remove('btn-locked');
      this.unlockBtn.classList.add('btn-unlocked');
      this.unlockBtn.innerHTML = `<span>Buka Halaman Selanjutnya</span> <span>✨</span>`;
    }

    if (typeof this.onVictory === 'function') {
      this.onVictory();
    }
  }
}

window.MemoryGame = MemoryGame;
