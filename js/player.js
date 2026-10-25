/**
 * Bespoke Audio Player for Tulus - Monokrom (Audio Asli)
 * Features:
 * - Pemutaran Lagu Asli Vokal Tulus (Bukan synth / bukan sekadar melodi)
 * - Manual playback only (NO autoplay)
 * - Slider Volume & tombol Mute/Unmute
 * - Tombol navigasi di atas player otomatis terbuka saat lagu diputar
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

    // Unlock button to Screen 3 (Posisinya di atas player)
    this.nextScreenBtn = document.getElementById(options.nextScreenBtnId || 'btn-to-screen3');
    this.hasPlayedOnce = false;

    // Lagu Utama: TULUS - MONOKROM (File Asli)
    this.track = {
      title: "Monokrom",
      artist: "Tulus",
      duration: 214, // 3:34
      src: "assets/audio/tulus-monokrom.m4a",
      fallbackSrc: "assets/audio/tulus-monokrom.mp3"
    };

    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = this.track.duration;
    this.volume = 0.85;
    this.isMuted = false;

    // Audio Element
    this.audio = new Audio();
    this.audio.preload = 'metadata';
    this.audio.volume = this.volume;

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

    // Audio element event listeners
    this.audio.addEventListener('loadedmetadata', () => {
      if (this.audio.duration && !isNaN(this.audio.duration)) {
        this.duration = this.audio.duration;
        if (this.totalTimeEl) this.totalTimeEl.textContent = this.formatTime(this.duration);
      }
    });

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
      if (this.audio.src.endsWith('.m4a') && this.track.fallbackSrc) {
        console.log('Mencoba fallback ke mp3...');
        this.audio.src = this.track.fallbackSrc;
        this.audio.load();
      }
    });
  }

  loadTrack() {
    if (this.titleEl) this.titleEl.textContent = this.track.title;
    if (this.artistEl) this.artistEl.textContent = this.track.artist;
    this.duration = this.track.duration;
    this.currentTime = 0;
    this.updateProgress();
    this.audio.src = this.track.src;
    this.audio.load();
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

    // Buka kunci tombol di atas player saat pertama kali lagu di-play!
    if (!this.hasPlayedOnce) {
      this.hasPlayedOnce = true;
      this.unlockNextScreenButton();
    }

    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.warn('Playback error:', err);
      });
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.playBtn) this.playBtn.innerHTML = '▶';
    if (this.vinylEl) this.vinylEl.classList.remove('spinning');
    if (this.soundWavesEl) this.soundWavesEl.classList.remove('playing');

    this.audio.pause();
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
    this.updateVolIcon();
  }

  toggleMute() {
    if (this.isMuted) {
      this.isMuted = false;
      this.audio.volume = this.volume || 0.85;
      if (this.volumeSlider) this.volumeSlider.value = this.audio.volume;
    } else {
      this.isMuted = true;
      this.audio.volume = 0;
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

  seek(event) {
    const rect = this.progressBar.getBoundingClientRect();
    const pos = (event.clientX - rect.left) / rect.width;
    this.currentTime = Math.floor(pos * this.duration);

    if (this.audio.src) {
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

window.SpotifyPlayer = SpotifyPlayer;
