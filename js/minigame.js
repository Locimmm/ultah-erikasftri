/**
 * Memory Match Minigame (16 Cards / 8 Pairs)
 * Custom 3D Dimensional Vector Cards - Zero AI Slop
 * Touch-optimized, Fisher-Yates shuffle, responsive locked/unlocked states
 */

class MemoryGame {
  constructor(options = {}) {
    this.gridElement = document.getElementById(options.gridId || 'game-grid');
    this.pairsDisplay = document.getElementById(options.pairsId || 'pairs-counter');
    this.movesDisplay = document.getElementById(options.movesId || 'moves-counter');
    this.unlockBtn = document.getElementById(options.buttonId || 'btn-unlock-hub');
    this.onVictory = options.onVictory || null;

    // 8 bespoke 3D dimensional illustrations
    this.items = [
      { id: 'cake', name: 'Birthday Cake', icon: 'assets/icons/3d-cake.svg' },
      { id: 'strawberry', name: 'Strawberry', icon: 'assets/icons/3d-strawberry.svg' },
      { id: 'ribbon', name: 'Pink Ribbon', icon: 'assets/icons/3d-ribbon.svg' },
      { id: 'heart', name: 'Sweet Heart', icon: 'assets/icons/3d-heart.svg' },
      { id: 'teddy', name: 'Teddy Bear', icon: 'assets/icons/3d-teddy.svg' },
      { id: 'sakura', name: 'Sakura Blossom', icon: 'assets/icons/3d-sakura.svg' },
      { id: 'cupcake', name: 'Cupcake', icon: 'assets/icons/3d-cupcake.svg' },
      { id: 'gift', name: 'Gift Box', icon: 'assets/icons/3d-gift.svg' },
    ];

    this.cards = [];
    this.hasFlippedCard = false;
    this.lockBoard = false;
    this.firstCard = null;
    this.secondCard = null;
    this.matchedPairs = 0;
    this.totalPairs = this.items.length; // 8 pairs = 16 cards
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
      this.unlockBtn.innerHTML = `
        <span>Buka Halaman Selanjutnya (0/${this.totalPairs})</span>
        <svg class="btn-lock-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      `;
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

    const deck = this.shuffle([...this.items, ...this.items]);

    deck.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.id = item.id;
      card.dataset.index = index;

      card.innerHTML = `
        <div class="card-face card-front">
          <img src="assets/icons/3d-card-cover.svg" alt="Cover" class="card-cover-img">
        </div>
        <div class="card-face card-back">
          <img src="${item.icon}" alt="${item.name}" class="card-icon-img">
        </div>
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
    const isMatch = this.firstCard.dataset.id === this.secondCard.dataset.id;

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
      this.pairsDisplay.textContent = `${this.matchedPairs} / ${this.totalPairs} Pasang`;
    }
    if (this.movesDisplay) {
      this.movesDisplay.textContent = `${this.moves} Langkah`;
    }

    // Update progress inside locked button
    if (this.unlockBtn && this.matchedPairs < this.totalPairs) {
      this.unlockBtn.innerHTML = `
        <span>Buka Halaman Selanjutnya (${this.matchedPairs}/${this.totalPairs})</span>
        <svg class="btn-lock-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      `;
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
      this.unlockBtn.innerHTML = `
        <span>Buka Halaman Selanjutnya</span>
        <svg class="btn-star-svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 2l2.4 7.4h7.6l-6.1 4.5 2.3 7.1-6.2-4.5-6.2 4.5 2.3-7.1-6.1-4.5h7.6z"/>
        </svg>
      `;
    }

    if (typeof this.onVictory === 'function') {
      this.onVictory();
    }
  }
}

window.MemoryGame = MemoryGame;
