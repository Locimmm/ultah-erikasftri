/**
 * Bespoke Audio Player for Tulus - Monokrom (Audio Asli)
 * Features:
 * - Langsung berbunyi seketika saat tombol Play ditekan (Skip silent intro 14.5 detik)
 * - Auto-loop: Otomatis memutar ulang dari awal saat lagu selesai
 * - Pemutaran Lagu Asli Vokal Tulus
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
    this.repeatBtn = document.getElementById(options.repeatBtnId || 'repeat-btn');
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

    // Intro offset: 14.5 detik (skip hening intro video lirik agar musik langsung bunyi saat Play ditekan)
    this.introOffset = 14.5;

    // Lagu Utama: TULUS - MONOKROM (File Asli)
    this.track = {
      title: "Monokrom",
      artist: "Tulus",
      duration: 214, // 3:34
      src: "assets/audio/tulus-monokrom.m4a",
      fallbackSrc: "assets/audio/tulus-monokrom.mp3"
    };

    this.isPlaying = false;
    this.duration = this.track.duration;
    this.volume = 0.85;
    this.isMuted = false;

    // Audio Element
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.volume = this.volume;
    this.audio.loop = true; // Auto repeat enabled natively!

    this.init();
  }

  getEffectiveDuration() {
    return Math.max(1, this.duration - this.introOffset);
  }

  getEffectiveCurrentTime() {
    return Math.max(0, this.audio.currentTime - this.introOffset);
  }

  init() {
    this.loadTrack();

    if (this.playBtn) this.playBtn.addEventListener('click', () => this.togglePlay());

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        // Reset to beginning of song
        this.audio.currentTime = this.introOffset;
        if (!this.isPlaying) this.play();
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        // Replay from beginning
        this.audio.currentTime = this.introOffset;
        if (!this.isPlaying) this.play();
      });
    }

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
        if (this.totalTimeEl) this.totalTimeEl.textContent = this.formatTime(this.getEffectiveDuration());
      }
    });

    this.audio.addEventListener('timeupdate', () => {
      // Jika waktu lagu masih di zona hening intro, percepat langsung ke awal melodi
      if (this.isPlaying && this.audio.currentTime < this.introOffset) {
        this.audio.currentTime = this.introOffset;
      }
      this.updateProgress();
    });

    // Otomatis putar ulang dari awal jika lagu habis (Auto-loop fallback)
    this.audio.addEventListener('ended', () => {
      this.audio.currentTime = this.introOffset;
      this.audio.play();
    });

    this.audio.addEventListener('error', () => {
      if (this.audio.src.endsWith('.m4a') && this.track.fallbackSrc) {
        console.log('Mencoba fallback audio...');
        this.audio.src = this.track.fallbackSrc;
        this.audio.load();
      }
    });
  }

  loadTrack() {
    if (this.titleEl) this.titleEl.textContent = this.track.title;
    if (this.artistEl) this.artistEl.textContent = this.track.artist;
    this.duration = this.track.duration;
    this.updateProgress();
    this.audio.src = this.track.src;
    this.audio.load();

    // Siapkan langsung di awal melodi (14.5 detik)
    this.audio.currentTime = this.introOffset;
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

    // Pastikan mulai langsung di awal petikan nada gitar (bukan hening)
    if (this.audio.currentTime < this.introOffset || this.audio.currentTime >= this.duration - 1) {
      this.audio.currentTime = this.introOffset;
    }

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
    const pos = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const targetTime = this.introOffset + (pos * this.getEffectiveDuration());

    if (this.audio.src) {
      this.audio.currentTime = targetTime;
    }
    this.updateProgress();
  }

  formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  updateProgress() {
    const effCurrent = this.getEffectiveCurrentTime();
    const effDuration = this.getEffectiveDuration();
    const percent = Math.min((effCurrent / effDuration) * 100, 100);

    if (this.progressFill) this.progressFill.style.width = `${percent}%`;
    if (this.currTimeEl) this.currTimeEl.textContent = this.formatTime(effCurrent);
    if (this.totalTimeEl) this.totalTimeEl.textContent = this.formatTime(effDuration);
  }
}

window.SpotifyPlayer = SpotifyPlayer;
