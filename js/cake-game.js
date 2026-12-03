/**
 * Interactive 2-Tier Birthday Cake Bakery & Room Party Game
 * Dedicated for Erika Safitri Nurapriyanti 🌸🎂
 * 
 * Stages:
 * 1. Add Ingredients (Flour, Sugar, Eggs, Butter, Milk/Vanilla)
 * 2. Whisk & Stir Batter (100% Fluffy Batter)
 * 3. Bake 2 Tiers in Vintage Oven
 * 4. Decorate 2-Tier Stacked Cake (Evenly distributed toppings matching photo)
 * 5. Birthday Room Party with Erika, Locim, jeems, yuko, & friends!
 *    - Drag matchstick right to strike & ignite 🔥
 *    - Drag burning matchstick to candle wick to light 🕯️
 *    - Blow candle with Erika & squad celebration 🎉
 */

class CakeAudioFX {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playPop() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.1);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  playStir() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.linearRampToValueAtTime(420, now + 0.07);
    osc.frequency.linearRampToValueAtTime(280, now + 0.14);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  playOvenDing() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [1046.5, 2093].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(idx === 0 ? 0.35 : 0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 1.2);
    });
  }

  playChime() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = now + idx * 0.06;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.2, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.35);
    });
  }

  playMatchStrike() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.18;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.Q.setValueAtTime(3.5, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
  }

  playFlameIgnite() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.15);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  playBlow() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.5;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, now);
    filter.frequency.linearRampToValueAtTime(180, now + 0.5);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
  }

  playFanfare() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const chords = [
      { f: 523.25, t: 0.0 },
      { f: 659.25, t: 0.12 },
      { f: 783.99, t: 0.24 },
      { f: 1046.50, t: 0.36 },
      { f: 1318.51, t: 0.52 },
      { f: 1567.98, t: 0.70 }
    ];

    chords.forEach(c => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const s = now + c.t;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(c.f, s);

      gain.gain.setValueAtTime(0.28, s);
      gain.gain.exponentialRampToValueAtTime(0.001, s + 0.7);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(s);
      osc.stop(s + 0.7);
    });
  }
}

class BirthdayCakeGame {
  constructor() {
    this.audio = new CakeAudioFX();
    this.currentStage = 1;
    this.totalStages = 5;

    // Stage 1: Ingredients
    this.requiredIngredients = ['flour', 'sugar', 'eggs', 'butter', 'milk'];
    this.addedIngredients = new Set();

    // Stage 2: Stirring
    this.stirProgress = 0;

    // Stage 3: Oven
    this.isBaking = false;
    this.isBaked = false;

    // Stage 4: Decorating 2-Tier Stacked Cake (Start Plain - No decorations pre-attached)
    this.currentFlavor = 'none';
    this.activeToppings = {
      strawberries: false,
      chocoblocks: false,
      chocoballs: false,
      cherries: false,
      blueberries: false,
      sprinkles: false,
      sakura: false,
      ribbon: false,
      plaque: false
    };

    // Stage 5: Room Party & Match Drag
    this.isMatchLit = false;
    this.isCandleLit = false;
    this.isCandleBlown = false;

    // Match Drag Tracking Variables
    this.isDraggingMatch = false;
    this.matchStartX = 0;
    this.matchStartY = 0;
    this.matchCurrentX = 0;
    this.matchCurrentY = 0;

    this.cacheDOM();
    this.bindEvents();
    this.initMatchDrag();
    this.updateStageUI();
  }

  cacheDOM() {
    this.stepNodes = document.querySelectorAll('.step-node');
    this.stages = {
      1: document.getElementById('cake-stage-1'),
      2: document.getElementById('cake-stage-2'),
      3: document.getElementById('cake-stage-3'),
      4: document.getElementById('cake-stage-4'),
      5: document.getElementById('cake-stage-5'),
    };

    // Stage 1 DOM
    this.ingredientCards = document.querySelectorAll('.ingredient-card');
    this.bowlBatter = document.getElementById('bowl-inner-batter');
    this.btnToStage2 = document.getElementById('btn-to-stage-2');

    // Stage 2 DOM
    this.whiskTool = document.getElementById('whisk-tool');
    this.mixingBowl2 = document.getElementById('mixing-bowl-2');
    this.stirProgressFill = document.getElementById('stir-progress-fill');
    this.stirProgressPercent = document.getElementById('stir-progress-percent');
    this.btnStirAction = document.getElementById('btn-stir-action');
    this.btnToStage3 = document.getElementById('btn-to-stage-3');
    this.batterFoamContainer = document.getElementById('batter-foam-container');

    // Stage 3 DOM
    this.ovenHeat = document.getElementById('oven-glow-heat');
    this.ovenTimerDisplay = document.getElementById('oven-display-time');
    this.panUpperSponge = document.getElementById('pan-upper-sponge');
    this.panLowerSponge = document.getElementById('pan-lower-sponge');
    this.steamPuff = document.getElementById('steam-puff-effect');
    this.btnBakeAction = document.getElementById('btn-bake-action');
    this.btnToStage4 = document.getElementById('btn-to-stage-4');

    // Stage 4 DOM
    this.flavorButtons = document.querySelectorAll('.flavor-pill-btn');
    this.toppingButtons = document.querySelectorAll('.topping-toggle-btn');
    this.btnToStage5 = document.getElementById('btn-to-stage-5');

    // Stage 5 DOM (Party Room Scene & Match Drag)
    this.matchGuideBanner = document.getElementById('match-guide-banner');
    this.matchTrackField = document.getElementById('match-track-field');
    this.draggableMatch = document.getElementById('draggable-matchstick');
    this.roomDimOverlay = document.getElementById('party-room-dim-overlay');
    this.roomCandleGlow = document.getElementById('party-room-candle-glow');
    this.btnBlowCandle = document.getElementById('btn-blow-candle');
    this.squadGreetingCard = document.getElementById('squad-greeting-card');
    this.btnReplayCake = document.getElementById('btn-replay-cake');

    // Characters in Room
    this.charErika = document.getElementById('char-erika');
    this.partyMembers = document.querySelectorAll('.party-member');
    this.speechBubbles = document.querySelectorAll('.speech-bubble-pop');
  }

  bindEvents() {
    // Stage 1: Add Ingredients
    this.ingredientCards.forEach(card => {
      card.addEventListener('click', () => {
        const ing = card.dataset.ingredient;
        this.addIngredient(ing, card);
      });
    });

    if (this.btnToStage2) {
      this.btnToStage2.addEventListener('click', () => this.goToStage(2));
    }

    // Stage 2: Stirring
    if (this.btnStirAction) {
      this.btnStirAction.addEventListener('click', () => this.handleStir());
    }
    if (this.mixingBowl2) {
      this.mixingBowl2.addEventListener('click', () => this.handleStir());
    }
    if (this.btnToStage3) {
      this.btnToStage3.addEventListener('click', () => this.goToStage(3));
    }

    // Stage 3: Baking
    if (this.btnBakeAction) {
      this.btnBakeAction.addEventListener('click', () => this.startBaking());
    }
    if (this.btnToStage4) {
      this.btnToStage4.addEventListener('click', () => this.goToStage(4));
    }

    // Stage 4: Decorating
    this.flavorButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const flavor = btn.dataset.flavor;
        this.setDripFlavor(flavor);
      });
    });

    this.toppingButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const topping = btn.dataset.topping;
        this.toggleTopping(topping, btn);
      });
    });

    if (this.btnToStage5) {
      this.btnToStage5.addEventListener('click', () => this.goToStage(5));
    }

    // Stage 5: Blow Candle
    if (this.btnBlowCandle) {
      this.btnBlowCandle.addEventListener('click', () => this.blowCandleWithSquad());
    }

    // Replay
    if (this.btnReplayCake) {
      this.btnReplayCake.addEventListener('click', () => this.resetGame());
    }
  }

  goToStage(stageNumber) {
    this.currentStage = stageNumber;
    this.updateStageUI();

    if (stageNumber === 4 || stageNumber === 5) {
      this.sync2TierCakeVisuals();
    }

    if (stageNumber === 5) {
      this.resetMatchstickPosition();
      this.matchGuideBanner.innerHTML = '👉 <strong>Langkah 1:</strong> Geser korek api ke <strong>KANAN</strong> di atas bantalan untuk menyalakan api! 🔥';
      this.matchGuideBanner.style.color = '#FAD074';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateStageUI() {
    this.stepNodes.forEach((node, idx) => {
      const stepIdx = idx + 1;
      node.classList.remove('active', 'completed');
      if (stepIdx === this.currentStage) {
        node.classList.add('active');
      } else if (stepIdx < this.currentStage) {
        node.classList.add('completed');
      }
    });

    Object.keys(this.stages).forEach(s => {
      const stageEl = this.stages[s];
      if (stageEl) {
        if (parseInt(s) === this.currentStage) {
          stageEl.classList.add('active');
        } else {
          stageEl.classList.remove('active');
        }
      }
    });
  }

  // ==========================================
  // STAGE 1: INGREDIENTS
  // ==========================================
  addIngredient(ingredientName, cardElement) {
    if (this.addedIngredients.has(ingredientName)) return;

    this.addedIngredients.add(ingredientName);
    cardElement.classList.add('added');
    const statusText = cardElement.querySelector('.ingredient-status');
    if (statusText) statusText.textContent = '✓ Masuk';

    this.audio.playPop();

    if (this.bowlBatter) {
      const progressPercent = (this.addedIngredients.size / this.requiredIngredients.length) * 65;
      this.bowlBatter.style.height = `${progressPercent}%`;
    }

    if (this.addedIngredients.size >= this.requiredIngredients.length) {
      this.audio.playChime();
      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }
      if (this.btnToStage2) {
        this.btnToStage2.style.display = 'flex';
        this.btnToStage2.classList.remove('btn-locked');
        this.btnToStage2.classList.add('btn-unlocked');
      }
    }
  }

  // ==========================================
  // STAGE 2: STIRRING
  // ==========================================
  handleStir() {
    if (this.stirProgress >= 100) return;

    this.stirProgress = Math.min(100, this.stirProgress + 12);
    this.audio.playStir();

    if (this.whiskTool) {
      this.whiskTool.classList.add('stirring');
      setTimeout(() => this.whiskTool.classList.remove('stirring'), 300);
    }
    if (this.mixingBowl2) {
      this.mixingBowl2.classList.add('stir-shake');
      setTimeout(() => this.mixingBowl2.classList.remove('stir-shake'), 300);
    }

    this.spawnBatterFoam();

    if (this.stirProgressFill) {
      this.stirProgressFill.style.width = `${this.stirProgress}%`;
    }
    if (this.stirProgressPercent) {
      this.stirProgressPercent.textContent = `${this.stirProgress}%`;
    }

    if (this.stirProgress >= 100) {
      this.audio.playChime();
      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }
      const bowlBatter2 = document.getElementById('bowl-inner-batter-2');
      if (bowlBatter2) {
        bowlBatter2.classList.add('fluffy-batter');
      }
      if (this.btnToStage3) {
        this.btnToStage3.style.display = 'flex';
        this.btnToStage3.classList.remove('btn-locked');
        this.btnToStage3.classList.add('btn-unlocked');
      }
      if (this.btnStirAction) {
        this.btnStirAction.style.display = 'none';
      }
    }
  }

  spawnBatterFoam() {
    if (!this.batterFoamContainer) return;
    const foam = document.createElement('div');
    foam.className = 'batter-foam';
    foam.style.left = `${Math.random() * 80 + 10}%`;
    foam.style.bottom = `${Math.random() * 30 + 20}px`;
    this.batterFoamContainer.appendChild(foam);
    setTimeout(() => foam.remove(), 600);
  }

  // ==========================================
  // STAGE 3: BAKING 2 TIERS IN OVEN
  // ==========================================
  startBaking() {
    if (this.isBaking || this.isBaked) return;
    this.isBaking = true;

    if (this.btnBakeAction) {
      this.btnBakeAction.disabled = true;
      this.btnBakeAction.textContent = '🔥 Sedang Dipanggang...';
    }

    if (this.ovenHeat) {
      this.ovenHeat.classList.add('baking');
    }
    if (this.steamPuff) {
      this.steamPuff.classList.add('active');
    }

    let timeLeft = 3;
    if (this.ovenTimerDisplay) {
      this.ovenTimerDisplay.textContent = `00:0${timeLeft}`;
    }

    const timerInterval = setInterval(() => {
      timeLeft--;
      if (this.ovenTimerDisplay) {
        this.ovenTimerDisplay.textContent = `00:0${timeLeft}`;
      }

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        this.completeBaking();
      }
    }, 1000);

    setTimeout(() => {
      if (this.panUpperSponge) this.panUpperSponge.classList.add('baked');
      if (this.panLowerSponge) this.panLowerSponge.classList.add('baked');
    }, 400);
  }

  completeBaking() {
    this.isBaking = false;
    this.isBaked = true;

    this.audio.playOvenDing();

    if (this.ovenTimerDisplay) {
      this.ovenTimerDisplay.textContent = 'READY!';
      this.ovenTimerDisplay.style.color = '#2ECC71';
    }
    if (this.ovenHeat) {
      this.ovenHeat.classList.remove('baking');
    }
    if (this.steamPuff) {
      this.steamPuff.classList.remove('active');
    }

    if (typeof window.launchConfetti === 'function') {
      window.launchConfetti();
    }

    if (this.btnBakeAction) {
      this.btnBakeAction.style.display = 'none';
    }
    if (this.btnToStage4) {
      this.btnToStage4.style.display = 'flex';
      this.btnToStage4.classList.remove('btn-locked');
      this.btnToStage4.classList.add('btn-unlocked');
    }
  }

  // ==========================================
  // STAGE 4: DECORATING 2-TIER CAKE
  // ==========================================
  setDripFlavor(flavor) {
    this.currentFlavor = flavor;
    this.flavorButtons.forEach(btn => {
      if (btn.dataset.flavor === flavor) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    this.audio.playChime();
    this.sync2TierCakeVisuals();
  }

  toggleTopping(toppingKey, btnElement) {
    this.activeToppings[toppingKey] = !this.activeToppings[toppingKey];
    if (this.activeToppings[toppingKey]) {
      btnElement.classList.add('active');
    } else {
      btnElement.classList.remove('active');
    }

    this.audio.playPop();
    this.sync2TierCakeVisuals();
  }

  sync2TierCakeVisuals() {
    // Flavor color stops
    const flavorColors = {
      chocolate: { stop1: '#5A2710', stop2: '#421A08', stop3: '#2D1104' },
      strawberry: { stop1: '#FF759F', stop2: '#E91E63', stop3: '#C2185B' },
      matcha: { stop1: '#A8E6CF', stop2: '#689F38', stop3: '#33691E' },
      vanilla: { stop1: '#FFFDF0', stop2: '#F5EECE', stop3: '#E0D2A6' },
      caramel: { stop1: '#F39C12', stop2: '#D35400', stop3: '#A04000' }
    };

    const showDrip = this.currentFlavor !== 'none';
    document.querySelectorAll('.cake-drip-path').forEach(el => {
      el.style.display = showDrip ? '' : 'none';
    });

    if (showDrip) {
      const colors = flavorColors[this.currentFlavor] || flavorColors.chocolate;
      ['dripGrad-4', 'dripGrad-5'].forEach(gradId => {
        const grad = document.getElementById(gradId);
        if (grad) {
          const stops = grad.querySelectorAll('stop');
          if (stops.length >= 3) {
            stops[0].setAttribute('stop-color', colors.stop1);
            stops[1].setAttribute('stop-color', colors.stop2);
            stops[2].setAttribute('stop-color', colors.stop3);
          }
        }
      });
    }

    // Toggle each topping/decoration type individually across both Stage 4 and Stage 5 cakes
    const mapping = {
      '.topping-strawberry': this.activeToppings.strawberries,
      '.topping-chocoblock': this.activeToppings.chocoblocks,
      '.topping-chocoball': this.activeToppings.chocoballs,
      '.topping-cherry': this.activeToppings.cherries,
      '.topping-blueberry': this.activeToppings.blueberries,
      '.topping-sprinkle': this.activeToppings.sprinkles,
      '.topping-sakura': this.activeToppings.sakura,
      '.decor-ribbon': this.activeToppings.ribbon,
      '.decor-plaque': this.activeToppings.plaque
    };

    Object.entries(mapping).forEach(([selector, isVisible]) => {
      document.querySelectorAll(selector).forEach(el => {
        el.style.display = isVisible ? '' : 'none';
      });
    });
  }

  // ==========================================
  // STAGE 5: MATCHSTICK INTERACTIVE DRAG
  // ==========================================
  initMatchDrag() {
    if (!this.draggableMatch) return;

    // Pointer events handle both mouse & touch uniformly
    const onPointerDown = (e) => {
      if (this.isCandleLit) return;
      this.isDraggingMatch = true;
      this.draggableMatch.setPointerCapture(e.pointerId);

      const rect = this.draggableMatch.getBoundingClientRect();
      this.matchStartX = e.clientX - rect.left;
      this.matchStartY = e.clientY - rect.top;

      e.preventDefault();
    };

    const onPointerMove = (e) => {
      if (!this.isDraggingMatch) return;

      const trackRect = this.matchTrackField.getBoundingClientRect();

      if (!this.isMatchLit) {
        // Phase 1: Sliding horizontally to the right across strike runway
        let offsetX = e.clientX - trackRect.left - this.matchStartX;
        offsetX = Math.max(8, Math.min(trackRect.width - 70, offsetX));

        this.draggableMatch.style.left = `${offsetX}px`;
        this.draggableMatch.style.top = '50%';
        this.draggableMatch.style.transform = 'translateY(-50%)';

        // Spawn friction sparks while dragging across the pad
        if (offsetX > 60 && Math.random() < 0.4) {
          this.spawnSpark(e.clientX, e.clientY);
        }

        // Check if dragged far enough to the right (threshold: > 140px or > 50% width)
        if (offsetX >= Math.min(180, trackRect.width - 90)) {
          this.igniteMatch();
        }
      } else {
        // Phase 2: Match is lit! Free drag in 2D towards the candle on top of the cake
        const fieldRect = this.matchTrackField.getBoundingClientRect();
        const freeX = e.clientX - fieldRect.left - this.matchStartX;
        const freeY = e.clientY - fieldRect.top - this.matchStartY;

        this.draggableMatch.style.left = `${freeX}px`;
        this.draggableMatch.style.top = `${freeY}px`;
        this.draggableMatch.style.transform = 'none';

        // Check proximity to the candle wick target
        this.checkCandleWickProximity();
      }

      e.preventDefault();
    };

    const onPointerUp = (e) => {
      if (!this.isDraggingMatch) return;
      this.isDraggingMatch = false;

      try {
        this.draggableMatch.releasePointerCapture(e.pointerId);
      } catch (err) {}

      // If user released unlit match before finishing strike, snap back to start
      if (!this.isMatchLit) {
        this.draggableMatch.style.left = '12px';
        this.draggableMatch.style.top = '50%';
        this.draggableMatch.style.transform = 'translateY(-50%)';
      }
    };

    this.draggableMatch.addEventListener('pointerdown', onPointerDown);
    this.draggableMatch.addEventListener('pointermove', onPointerMove);
    this.draggableMatch.addEventListener('pointerup', onPointerUp);
    this.draggableMatch.addEventListener('pointercancel', onPointerUp);
  }

  spawnSpark(clientX, clientY) {
    const spark = document.createElement('div');
    spark.className = 'friction-spark';
    spark.style.left = `${clientX}px`;
    spark.style.top = `${clientY}px`;
    spark.style.setProperty('--dx', `${(Math.random() - 0.5) * 40}px`);
    spark.style.setProperty('--dy', `${(Math.random() - 0.5) * 40}px`);
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 400);
  }

  igniteMatch() {
    if (this.isMatchLit) return;
    this.isMatchLit = true;

    this.audio.playMatchStrike();
    setTimeout(() => this.audio.playFlameIgnite(), 100);

    this.draggableMatch.classList.add('lit');

    if (this.matchGuideBanner) {
      this.matchGuideBanner.innerHTML = '🔥 <strong>Korek Menyala!</strong> Sekarang seret korek ke atas mengarah ke <strong>lilin kue</strong>! 🕯️';
      this.matchGuideBanner.style.color = '#FFA3BE';
    }
  }

  checkCandleWickProximity() {
    if (!this.isMatchLit || this.isCandleLit) return;

    // Get candle wick bounding box in the party room
    const targetWick = document.querySelector('#party-table-cake-overlay #candle-wick-target') ||
                       document.getElementById('candle-wick-target');
    if (!targetWick) return;

    const wickRect = targetWick.getBoundingClientRect();
    const matchHead = this.draggableMatch.querySelector('.match-stick-head');
    const headRect = matchHead.getBoundingClientRect();

    // Calculate distance between center of match head and candle wick
    const dist = Math.hypot(
      (headRect.left + headRect.width / 2) - (wickRect.left + wickRect.width / 2),
      (headRect.top + headRect.height / 2) - (wickRect.top + wickRect.height / 2)
    );

    // If within 55px radius, ignite the candle!
    if (dist < 55) {
      this.lightCandleSuccess();
    }
  }

  lightCandleSuccess() {
    if (this.isCandleLit) return;
    this.isCandleLit = true;

    this.audio.playFlameIgnite();

    // Ignite candle flame elements on all 2-tier cakes
    document.querySelectorAll('#candle-flame-element').forEach(flame => {
      flame.classList.add('lit');
    });

    // Fade out matchstick gracefully
    this.draggableMatch.style.opacity = '0';
    setTimeout(() => {
      this.draggableMatch.style.display = 'none';
    }, 400);

    // Turn on warm candlelit room ambiance
    if (this.roomDimOverlay) this.roomDimOverlay.style.opacity = '0.7';
    if (this.roomCandleGlow) this.roomCandleGlow.style.opacity = '1';

    if (typeof window.launchConfetti === 'function') {
      window.launchConfetti();
    }

    if (this.matchGuideBanner) {
      this.matchGuideBanner.innerHTML = '✨ <strong>Lilin Menyala Hangat!</strong> Saatnya make a wish dan tiup lilin bersama! ✨';
      this.matchGuideBanner.style.color = '#2ECC71';
    }

    if (this.btnBlowCandle) {
      this.btnBlowCandle.style.display = 'flex';
      this.btnBlowCandle.classList.remove('btn-locked');
      this.btnBlowCandle.classList.add('btn-unlocked');
    }
  }

  resetMatchstickPosition() {
    this.isMatchLit = false;
    this.isCandleLit = false;
    this.isCandleBlown = false;

    if (this.draggableMatch) {
      this.draggableMatch.style.display = 'block';
      this.draggableMatch.style.opacity = '1';
      this.draggableMatch.classList.remove('lit');
      this.draggableMatch.style.left = '12px';
      this.draggableMatch.style.top = '50%';
      this.draggableMatch.style.transform = 'translateY(-50%)';
    }

    document.querySelectorAll('#candle-flame-element').forEach(flame => {
      flame.classList.remove('lit');
    });
    document.querySelectorAll('#candle-smoke-element').forEach(smoke => {
      smoke.classList.remove('puff');
    });

    if (this.roomDimOverlay) this.roomDimOverlay.style.opacity = '0';
    if (this.roomCandleGlow) this.roomCandleGlow.style.opacity = '0';
  }

  // ==========================================
  // STAGE 6: BLOW CANDLE WITH SQUAD
  // ==========================================
  blowCandleWithSquad() {
    if (this.isCandleBlown) return;
    this.isCandleBlown = true;

    // Erika blowing pose
    if (this.charErika) {
      this.charErika.classList.add('blowing');
    }

    this.audio.playBlow();

    // Extinguish candle flame & show smoke
    document.querySelectorAll('#candle-flame-element').forEach(flame => {
      flame.classList.remove('lit');
    });
    document.querySelectorAll('#candle-smoke-element').forEach(smoke => {
      smoke.classList.add('puff');
    });

    if (this.btnBlowCandle) {
      this.btnBlowCandle.style.display = 'none';
    }

    // Party Celebration reaction!
    setTimeout(() => {
      if (this.charErika) {
        this.charErika.classList.remove('blowing');
      }

      // Restore bright celebration lighting while keeping everyone in exact same spot
      if (this.roomDimOverlay) this.roomDimOverlay.style.opacity = '0';
      if (this.roomCandleGlow) this.roomCandleGlow.style.opacity = '0';

      // Subtle glow on characters without moving their position
      this.partyMembers.forEach(m => m.classList.add('cheering'));

      // Show dialogue bubbles
      this.speechBubbles.forEach((bubble, idx) => {
        setTimeout(() => bubble.classList.add('active'), idx * 250);
      });

      this.audio.playFanfare();

      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
        setTimeout(() => window.launchConfetti(), 400);
        setTimeout(() => window.launchConfetti(), 800);
      }

      // Show Friendship Greeting Card
      if (this.squadGreetingCard) {
        this.squadGreetingCard.style.display = 'block';
      }

      if (this.matchGuideBanner) {
        this.matchGuideBanner.innerHTML = '🎉 <strong>SELAMAT ULANG TAHUN ERIKA!</strong> 🎉';
        this.matchGuideBanner.style.color = '#FF5E8E';
      }
    }, 600);
  }

  resetGame() {
    this.currentStage = 1;
    this.addedIngredients.clear();
    this.stirProgress = 0;
    this.isBaking = false;
    this.isBaked = false;
    this.isMatchLit = false;
    this.isCandleLit = false;
    this.isCandleBlown = false;

    // Reset Stage 4 to plain
    this.currentFlavor = 'none';
    Object.keys(this.activeToppings).forEach(k => {
      this.activeToppings[k] = false;
    });
    this.flavorButtons.forEach(btn => btn.classList.remove('active'));
    this.toppingButtons.forEach(btn => btn.classList.remove('active'));
    this.sync2TierCakeVisuals();

    // Reset Stage 1
    this.ingredientCards.forEach(c => {
      c.classList.remove('added');
      const st = c.querySelector('.ingredient-status');
      if (st) st.textContent = '+ Masukkan';
    });
    if (this.bowlBatter) this.bowlBatter.style.height = '0%';
    if (this.btnToStage2) this.btnToStage2.style.display = 'none';

    // Reset Stage 2
    if (this.stirProgressFill) this.stirProgressFill.style.width = '0%';
    if (this.stirProgressPercent) this.stirProgressPercent.textContent = '0%';
    if (this.btnToStage3) this.btnToStage3.style.display = 'none';
    if (this.btnStirAction) this.btnStirAction.style.display = 'flex';

    // Reset Stage 3
    if (this.panUpperSponge) this.panUpperSponge.classList.remove('baked');
    if (this.panLowerSponge) this.panLowerSponge.classList.remove('baked');
    if (this.btnBakeAction) {
      this.btnBakeAction.style.display = 'flex';
      this.btnBakeAction.disabled = false;
      this.btnBakeAction.textContent = '🔥 Nyalakan Oven (180°C)';
    }
    if (this.btnToStage4) this.btnToStage4.style.display = 'none';

    // Reset Stage 5
    this.partyMembers.forEach(m => m.classList.remove('cheering'));
    this.speechBubbles.forEach(b => b.classList.remove('active'));
    if (this.squadGreetingCard) this.squadGreetingCard.style.display = 'none';

    this.resetMatchstickPosition();
    this.updateStageUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

window.cakeGameInstance = null;
