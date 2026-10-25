/**
 * TikTok Style Spotify Player Controller
 * Plays Tulus - Monokrom (MP3 Asli)
 * Native looping, volume slider, smooth scrub & play state sync
 */

class SpotifyPlayer {
  constructor(options = {}) {
    this.playBtn = document.getElementById(options.playBtnId || 'play-btn');
    this.prevBtn = document.getElementById(options.prevBtnId || 'prev-btn');
    this.nextBtn = document.getElementById(options.nextBtnId || 'next-btn');
    this.heartBtn = document.getElementById(options.heartBtnId || 'heart-btn');
    this.progressBar = document.getElementById(options.progressBarId || 'timeline-bg');
    this.progressFill = document.getElementById(options.progressFillId || 'timeline-fill');
    this.currTimeEl = document.getElementById(options.currTimeId || 'current-time');
    this.totalTimeEl = document.getElementById(options.totalTimeId || 'total-time');
    this.titleEl = document.getElementById(options.titleId || 'track-title');
    this.artistEl = document.getElementById(options.artistId || 'track-artist');
    this.vinylEl = document.getElementById(options.vinylId || 'vinyl-plate');
    this.soundWavesEl = document.getElementById(options.soundWavesId || 'soundwaves');

    // Volume elements
    this.volumeSlider = document.getElementById(options.volumeSliderId || 'volume-slider');
    this.volToggleBtn = document.getElementById(options.volToggleId || 'btn-volume-toggle');
    this.volIcon = document.getElementById(options.volIconId || 'vol-icon');

    // Track metadata
    this.track = {
      title: "Monokrom",
      artist: "Tulus",
      src: "assets/audio/tulus-monokrom.mp3"
    };

    this.isPlaying = false;
    this.duration = 212;
    this.volume = 0.85;
    this.isMuted = false;

    // Audio Element
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.volume = this.volume;
    this.audio.loop = true; // Auto repeat enabled natively

    this.init();
  }

  init() {
    this.loadTrack();

    if (this.playBtn) this.playBtn.addEventListener('click', () => this.togglePlay());

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.audio.currentTime = 0;
        if (!this.isPlaying) this.play();
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.audio.currentTime = 0;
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

    // Audio Events
    this.audio.addEventListener('loadedmetadata', () => {
      if (this.audio.duration && !isNaN(this.audio.duration)) {
        this.duration = this.audio.duration;
        if (this.totalTimeEl) this.totalTimeEl.textContent = this.formatTime(this.duration);
      }
    });

    this.audio.addEventListener('timeupdate', () => {
      this.updateProgress();
    });

    this.audio.addEventListener('ended', () => {
      this.audio.currentTime = 0;
      this.audio.play();
    });
  }

  loadTrack() {
    if (this.titleEl) this.titleEl.textContent = this.track.title;
    if (this.artistEl) this.artistEl.textContent = this.track.artist;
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
    if (this.soundWavesEl) this.soundWavesEl.classList.add('active');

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
    if (this.soundWavesEl) this.soundWavesEl.classList.remove('active');

    this.audio.pause();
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
    const targetTime = pos * this.duration;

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
    const cur = this.audio.currentTime || 0;
    const dur = this.duration || 1;
    const percent = Math.min((cur / dur) * 100, 100);

    if (this.progressFill) this.progressFill.style.width = `${percent}%`;
    if (this.currTimeEl) this.currTimeEl.textContent = this.formatTime(cur);
    if (this.totalTimeEl) this.totalTimeEl.textContent = this.formatTime(dur);
  }
}

window.SpotifyPlayer = SpotifyPlayer;
