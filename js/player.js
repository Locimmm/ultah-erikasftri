/**
 * Bespoke Audio Player for Tulus - Monokrom
 * Features:
 * - Manual playback only (NO autoplay)
 * - Volume control slider & mute toggle
 * - Unlocks the Next Screen button upon first play
 * - Soothing acoustic melody synthesis fallback
 */

class SpotifyPlayer {
  constructor(options = {}) {
    this.playBtn = document.getElementById(options.playBtnId || 'play-btn');
    this.prevBtn = document.getElementById(options.prevBtnId || 'prev-btn');
    this.nextBtn = document.getElementById(options.nextBtnId || 'next-btn');
    this.heartBtn = document.getElementById(options.heartBtnId || 'heart-btn');
    this.progressBar = document.getElementById(options.progressBarId || 'scrubber-track');
    this.progressFill = document.getElementById(options.progressFillId || 'scrubber-fill');
    this.currTimeEl = document.getElementById(options.currTimeId || 'current-time');
    this.totalTimeEl = document.getElementById(options.totalTimeId || 'total-time');
    this.titleEl = document.getElementById(options.titleId || 'track-title');
    this.artistEl = document.getElementById(options.artistId || 'track-artist');
    this.vinylEl = document.getElementById(options.vinylId || 'vinyl-disc');
    this.soundWavesEl = document.getElementById(options.soundWavesId || 'soundwaves');

    // Volume elements
    this.volumeSlider = document.getElementById(options.volumeSliderId || 'volume-slider');
    this.volToggleBtn = document.getElementById(options.volToggleId || 'btn-volume-toggle');
    this.volIcon = document.getElementById(options.volIconId || 'vol-icon');

    // Unlock button to Screen 3
    this.nextScreenBtn = document.getElementById(options.nextScreenBtnId || 'btn-to-screen3');
    this.hasPlayedOnce = false;

    // Featured song: Tulus - Monokrom
    this.track = {
      title: "Monokrom",
      artist: "Tulus",
      duration: 214, // 3:34
      src: "assets/audio/tulus-monokrom.mp3"
    };

    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = this.track.duration;
    this.timer = null;
    this.volume = 0.85;
    this.isMuted = false;

    this.audio = new Audio();
    this.audio.volume = this.volume;
    this.synthEngine = new MonokromSynthEngine();

    this.init();
  }

  init() {
    this.loadTrack();

    if (this.playBtn) this.playBtn.addEventListener('click', () => this.togglePlay());

    if (this.heartBtn) {
      this.heartBtn.addEventListener('click', () => {
        this.heartBtn.classList.toggle('favorited');
        if (typeof window.launchConfetti === 'function' && this.heartBtn.classList.contains('favorited')) {
          window.launchConfetti();
        }
      });
    }

    if (this.progressBar) {
      this.progressBar.addEventListener('click', (e) => this.seek(e));
    }

    // Volume Slider
    if (this.volumeSlider) {
      this.volumeSlider.value = this.volume;
      this.volumeSlider.addEventListener('input', (e) => {
        this.setVolume(parseFloat(e.target.value));
      });
    }

    // Volume Mute Toggle
    if (this.volToggleBtn) {
      this.volToggleBtn.addEventListener('click', () => {
        this.toggleMute();
      });
    }

    // Audio element listeners
    this.audio.addEventListener('timeupdate', () => {
      this.currentTime = this.audio.currentTime;
      this.updateProgress();
    });

    this.audio.addEventListener('ended', () => {
      this.pause();
      this.currentTime = 0;
      this.updateProgress();
    });

    this.audio.addEventListener('error', () => {
      console.log('File MP3 belum tersedia di assets/audio/tulus-monokrom.mp3, menggunakan melodi akustik Monokrom.');
    });
  }

  loadTrack() {
    if (this.titleEl) this.titleEl.textContent = this.track.title;
    if (this.artistEl) this.artistEl.textContent = this.track.artist;
    this.duration = this.track.duration;
    this.currentTime = 0;
    this.updateProgress();
    this.audio.src = this.track.src;
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    this.isPlaying = true;
    if (this.playBtn) this.playBtn.innerHTML = '⏸';
    if (this.vinylEl) this.vinylEl.classList.add('spinning');
    if (this.soundWavesEl) this.soundWavesEl.classList.add('playing');

    // Trigger unlock of the next button on first play!
    if (!this.hasPlayedOnce) {
      this.hasPlayedOnce = true;
      this.unlockNextScreenButton();
    }

    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback acoustic synth
        this.synthEngine.setVolume(this.isMuted ? 0 : this.volume);
        this.synthEngine.start();
        this.startSimulatedTimer();
      });
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.playBtn) this.playBtn.innerHTML = '▶';
    if (this.vinylEl) this.vinylEl.classList.remove('spinning');
    if (this.soundWavesEl) this.soundWavesEl.classList.remove('playing');

    this.audio.pause();
    this.synthEngine.stop();
    this.stopSimulatedTimer();
  }

  unlockNextScreenButton() {
    if (this.nextScreenBtn) {
      this.nextScreenBtn.disabled = false;
      this.nextScreenBtn.classList.remove('btn-locked');
      this.nextScreenBtn.classList.add('btn-unlocked');
      this.nextScreenBtn.innerHTML = `<span>Buka Kartu Ucapan & Foto</span> <span>💌</span>`;

      if (typeof window.launchConfetti === 'function') {
        window.launchConfetti();
      }
    }
  }

  setVolume(val) {
    this.volume = val;
    this.isMuted = val === 0;
    this.audio.volume = this.volume;
    this.synthEngine.setVolume(this.volume);
    this.updateVolIcon();
  }

  toggleMute() {
    if (this.isMuted) {
      this.isMuted = false;
      this.audio.volume = this.volume || 0.8;
      this.synthEngine.setVolume(this.audio.volume);
      if (this.volumeSlider) this.volumeSlider.value = this.audio.volume;
    } else {
      this.isMuted = true;
      this.audio.volume = 0;
      this.synthEngine.setVolume(0);
      if (this.volumeSlider) this.volumeSlider.value = 0;
    }
    this.updateVolIcon();
  }

  updateVolIcon() {
    if (!this.volIcon) return;
    if (this.isMuted || this.audio.volume === 0) {
      this.volIcon.textContent = '🔇';
    } else if (this.audio.volume < 0.5) {
      this.volIcon.textContent = '🔉';
    } else {
      this.volIcon.textContent = '🔊';
    }
  }

  startSimulatedTimer() {
    this.stopSimulatedTimer();
    this.timer = setInterval(() => {
      this.currentTime++;
      if (this.currentTime >= this.duration) {
        this.pause();
        this.currentTime = 0;
      }
      this.updateProgress();
    }, 1000);
  }

  stopSimulatedTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  seek(event) {
    const rect = this.progressBar.getBoundingClientRect();
    const pos = (event.clientX - rect.left) / rect.width;
    this.currentTime = Math.floor(pos * this.duration);

    if (this.audio.src && !isNaN(this.audio.duration)) {
      this.audio.currentTime = this.currentTime;
    }
    this.updateProgress();
  }

  formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  updateProgress() {
    const percent = Math.min((this.currentTime / this.duration) * 100, 100);
    if (this.progressFill) this.progressFill.style.width = `${percent}%`;
    if (this.currTimeEl) this.currTimeEl.textContent = this.formatTime(this.currentTime);
    if (this.totalTimeEl) this.totalTimeEl.textContent = this.formatTime(this.duration);
  }
}

/**
 * Nostalgic Acoustic Melody Synthesizer for Tulus - Monokrom
 * Warm chords: F - C/E - Dm7 - C - Bb - F/A - Gm7 - C7
 */
class MonokromSynthEngine {
  constructor() {
    this.ctx = null;
    this.interval = null;
    this.step = 0;
    this.masterGain = null;
    this.volume = 0.85;

    this.chords = [
      [174.61, 220.00, 261.63, 349.23], // Fmaj
      [164.81, 196.00, 246.94, 329.63], // C/E
      [146.83, 220.00, 261.63, 349.23], // Dm7
      [130.81, 196.00, 261.63, 329.63], // C
      [116.54, 174.61, 233.08, 293.66], // Bb
      [110.00, 174.61, 220.00, 261.63], // F/A
      [98.00,  146.83, 196.00, 293.66], // Gm7
      [130.81, 164.81, 196.00, 233.08]  // C7
    ];
  }

  initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(vol) {
    this.volume = vol;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(vol, this.ctx.currentTime);
    }
  }

  playGentleNote(freq, time, duration = 1.9) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    noteGain.gain.setValueAtTime(0.001, time);
    noteGain.gain.exponentialRampToValueAtTime(0.07, time + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  start() {
    this.initCtx();
    this.stop();

    const playCycle = () => {
      if (!this.ctx) return;
      const chordIndex = this.step % this.chords.length;
      const chord = this.chords[chordIndex];
      const now = this.ctx.currentTime;

      chord.forEach((freq, idx) => {
        this.playGentleNote(freq, now + idx * 0.26, 2.2);
      });

      this.step++;
    };

    playCycle();
    this.interval = setInterval(playCycle, 1750);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

window.SpotifyPlayer = SpotifyPlayer;
