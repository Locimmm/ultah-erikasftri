/**
 * Bespoke Audio Player & Romantic Acoustic Piano Engine
 * Designed for Erika Safitri Nurapriyanti's Celebration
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

    // Playlist: Syahdu English romantic songs
    this.playlist = [
      {
        title: "Until I Found You",
        artist: "Stephen Sanchez",
        duration: 178,
        src: "assets/audio/until-i-found-you.mp3"
      },
      {
        title: "golden hour (Piano Acoustic)",
        artist: "JVKE",
        duration: 210,
        src: "assets/audio/golden-hour.mp3"
      },
      {
        title: "BIRDS OF A FEATHER",
        artist: "Billie Eilish",
        duration: 195,
        src: "assets/audio/birds-of-a-feather.mp3"
      }
    ];

    this.currentIndex = 0;
    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = this.playlist[0].duration;
    this.timer = null;

    this.audio = new Audio();
    this.synthEngine = new RomanticSynthEngine();

    this.init();
  }

  init() {
    this.loadTrack(0);

    if (this.playBtn) this.playBtn.addEventListener('click', () => this.togglePlay());
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevTrack());
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextTrack());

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

    this.audio.addEventListener('timeupdate', () => {
      this.currentTime = this.audio.currentTime;
      this.updateProgress();
    });

    this.audio.addEventListener('ended', () => {
      this.nextTrack();
    });

    this.audio.addEventListener('error', () => {
      // Fallback seamlessly to acoustic synth
    });
  }

  loadTrack(index) {
    this.currentIndex = (index + this.playlist.length) % this.playlist.length;
    const track = this.playlist[this.currentIndex];

    if (this.titleEl) this.titleEl.textContent = track.title;
    if (this.artistEl) this.artistEl.textContent = track.artist;
    this.duration = track.duration;
    this.currentTime = 0;
    this.updateProgress();

    this.audio.src = track.src;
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

    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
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

  startSimulatedTimer() {
    this.stopSimulatedTimer();
    this.timer = setInterval(() => {
      this.currentTime++;
      if (this.currentTime >= this.duration) {
        this.nextTrack();
      } else {
        this.updateProgress();
      }
    }, 1000);
  }

  stopSimulatedTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  prevTrack() {
    const wasPlaying = this.isPlaying;
    this.loadTrack(this.currentIndex - 1);
    if (wasPlaying) this.play();
  }

  nextTrack() {
    const wasPlaying = this.isPlaying;
    this.loadTrack(this.currentIndex + 1);
    if (wasPlaying) this.play();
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
 * Romantic Acoustic Piano Synthesizer (Web Audio API)
 * Plays warm, soothing acoustic arpeggios
 */
class RomanticSynthEngine {
  constructor() {
    this.ctx = null;
    this.interval = null;
    this.step = 0;

    // Cmaj7 -> Am9 -> Fmaj7 -> Gsus4 progression
    this.chords = [
      [261.63, 329.63, 392.00, 493.88],
      [220.00, 261.63, 329.63, 392.00],
      [174.61, 261.63, 329.63, 349.23],
      [196.00, 246.94, 293.66, 392.00]
    ];
  }

  initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playGentleNote(freq, time, duration = 1.8) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(0.06, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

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
        this.playGentleNote(freq, now + idx * 0.28, 2.0);
      });

      this.step++;
    };

    playCycle();
    this.interval = setInterval(playCycle, 1900);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

window.SpotifyPlayer = SpotifyPlayer;
