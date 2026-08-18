/* ==========================================================================
   BREATH MIRROR - SHARED UTILITIES, PROCEDURAL AUDIO & STATE MANAGEMENT
   ========================================================================== */

// ── SVG Vector Icon Library ──────────────────────────────────────────────
function Icon(name, extraClass = '') {
  const cls = `icon ${extraClass}`.trim();
  const icons = {
    wind: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
    home: `<svg class="${cls}" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    mirror: `<svg class="${cls}" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`,
    gallery: `<svg class="${cls}" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    breathe: `<svg class="${cls}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`,
    journal: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    settings: `<svg class="${cls}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    rain: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 2 14.9"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`,
    cloud: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M17.5 19 19 16.5c.5-1 .5-2 0-3s-1.5-1.5-2.5-1.5c-1.5 0-2.5 1-3 2.5"/><path d="M6.5 19 8 16.5c.5-1 .5-2 0-3s-1.5-1.5-2.5-1.5c-1.5 0-2.5 1-3 2.5"/><path d="M12 19l1.5-2.5c.5-1 .5-2 0-3s-1.5-1.5-2.5-1.5c-1.5 0-2.5 1-3 2.5"/></svg>`,
    camera: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    trash: `<svg class="${cls}" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
    download: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    undo: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
    close: `<svg class="${cls}" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    play: `<svg class="${cls}" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    stop: `<svg class="${cls}" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12"/></svg>`,
    sparkles: `<svg class="${cls}" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/></svg>`,
    leaf: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 19 2c1 2 2 4.1 2 9 0 5-4 9-10 9z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    moon: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    box: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    wave: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M2 12c.6 0 1.2-.2 1.7-.7l4.3-4.3c1-1 2.6-1 3.6 0l4.3 4.3c1 1 2.6 1 3.6 0l2.8-2.8c.5-.5 1.1-.7 1.7-.7"/></svg>`,
    sun: `<svg class="${cls}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    flame: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3.5z"/></svg>`,
    bowl: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M2 12a10 10 0 0 0 20 0H2z"/><path d="M7 21h10"/><path d="M12 12v9"/></svg>`,
    heart: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    star: `<svg class="${cls}" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    brush: `<svg class="${cls}" viewBox="0 0 24 24"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>`,
    music: `<svg class="${cls}" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    slideshow: `<svg class="${cls}" viewBox="0 0 24 24"><rect width="18" height="14" x="3" y="3" rx="2"/><path d="m9 8 6 3-6 3V8z"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>`,
    grid: `<svg class="${cls}" viewBox="0 0 24 24"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
    copy: `<svg class="${cls}" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`
  };

  return icons[name] || `<svg class="${cls}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>`;
}

// ── Daily Mindfulness Streak Vault ───────────────────────────────────────
const StreakVault = {
  key: 'breath_streak_data',

  getData() {
    try {
      return JSON.parse(localStorage.getItem(this.key) || '{"streak": 1, "lastActiveDate": "", "totalMinutes": 0}');
    } catch(e) {
      return { streak: 1, lastActiveDate: '', totalMinutes: 0 };
    }
  },

  logActivity(minutes = 1) {
    const data = this.getData();
    const today = new Date().toISOString().split('T')[0];
    
    if (data.lastActiveDate === today) {
      data.totalMinutes += minutes;
    } else {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (data.lastActiveDate === yesterday) {
        data.streak += 1;
      } else if (data.lastActiveDate === '') {
        data.streak = 1;
      } else {
        data.streak = 1;
      }
      data.lastActiveDate = today;
      data.totalMinutes += minutes;
    }

    localStorage.setItem(this.key, JSON.stringify(data));
    return data;
  }
};

// ── Shared Navigation Renderer ───────────────────────────────────────────
function renderNavbar() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const streak = StreakVault.getData().streak || 1;
  
  const navHTML = `
    <nav class="navbar">
      <a href="index.html" class="nav-brand">
        <div class="nav-brand-icon">${Icon('wind')}</div>
        <span>Breath Mirror</span>
      </a>
      <ul class="nav-links">
        <li class="nav-item"><a href="index.html" class="${currentPath === 'index.html' || currentPath === '' ? 'active' : ''}">${Icon('home')} Home</a></li>
        <li class="nav-item"><a href="breath-mirror.html" class="${currentPath === 'breath-mirror.html' ? 'active' : ''}">${Icon('mirror')} Mirror Studio</a></li>
        <li class="nav-item"><a href="gallery.html" class="${currentPath === 'gallery.html' ? 'active' : ''}">${Icon('gallery')} Gallery</a></li>
        <li class="nav-item"><a href="breathing.html" class="${currentPath === 'breathing.html' ? 'active' : ''}">${Icon('breathe')} Breathe</a></li>
        <li class="nav-item"><a href="journal.html" class="${currentPath === 'journal.html' ? 'active' : ''}">${Icon('journal')} Journal</a></li>
        <li class="nav-item"><a href="settings.html" class="${currentPath === 'settings.html' ? 'active' : ''}">${Icon('settings')} Settings</a></li>
      </ul>
      <div class="nav-right-cluster">
        <div class="streak-badge" title="Mindfulness Streak">
          ${Icon('flame')} <span>${streak} Day${streak > 1 ? 's' : ''}</span>
        </div>
      </div>
    </nav>
  `;
  
  document.body.insertAdjacentHTML('afterbegin', navHTML);
}

// ── Theme Manager ────────────────────────────────────────────────────────
function applyTheme() {
  const theme = localStorage.getItem('breath_theme') || 'midnight';
  document.documentElement.setAttribute('data-theme', theme);
}

// ── Photo Vault Storage ──────────────────────────────────────────────────
const PhotoVault = {
  key: 'breath_mirror_photos',

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.key) || '[]');
    } catch(e) {
      return [];
    }
  },

  save(dataUrl, caption = 'Breath Memory') {
    const photos = this.getAll();
    const newPhoto = {
      id: 'photo_' + Date.now(),
      url: dataUrl,
      caption: caption,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      retroStamp: `'${String(new Date().getFullYear()).slice(2)} ${String(new Date().getMonth()+1).padStart(2,'0')} ${String(new Date().getDate()).padStart(2,'0')}`,
      timestamp: Date.now()
    };
    photos.unshift(newPhoto);
    try {
      localStorage.setItem(this.key, JSON.stringify(photos.slice(0, 40)));
    } catch(e) {
      photos.pop();
      localStorage.setItem(this.key, JSON.stringify(photos));
    }
    StreakVault.logActivity(1);
    return newPhoto;
  },

  delete(id) {
    let photos = this.getAll();
    photos = photos.filter(p => p.id !== id);
    localStorage.setItem(this.key, JSON.stringify(photos));
  },

  clearAll() {
    localStorage.removeItem(this.key);
  }
};

// ── Journal Storage ──────────────────────────────────────────────────────
const JournalVault = {
  key: 'breath_mirror_journal',

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.key) || '[]');
    } catch(e) {
      return [];
    }
  },

  save(content, mood = 'Calm') {
    const entries = this.getAll();
    const newEntry = {
      id: 'journal_' + Date.now(),
      content: content,
      mood: mood,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };
    entries.unshift(newEntry);
    localStorage.setItem(this.key, JSON.stringify(entries));
    StreakVault.logActivity(2);
    return newEntry;
  },

  delete(id) {
    let entries = this.getAll();
    entries = entries.filter(e => e.id !== id);
    localStorage.setItem(this.key, JSON.stringify(entries));
  }
};

// ── Upgraded Procedural Web Audio Synthesizer & ASMR Engine ─────────────
class AmbientSynth {
  constructor() {
    this.ctx = null;
    this.activeNodes = [];
    this.masterGain = null;
    this.currentTrack = null;
    this.lastWipeTime = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMasterVolume(val) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(Math.max(0, Math.min(1, val)), this.ctx.currentTime);
    }
  }

  // 1. Shutter Camera Flash Sound
  playShutterSound() {
    this.init();
    const now = this.ctx.currentTime;
    
    // Mechanical click impulse
    const osc = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);
    
    clickGain.gain.setValueAtTime(0.4, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    
    osc.connect(clickGain);
    clickGain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);

    // Warm chime resonant tail
    setTimeout(() => this.playChime(784, 1.2), 60);
  }

  // 2. Real Glass Squeak / Wipe ASMR Friction Sound
  playGlassWipeSound(speed = 1) {
    this.init();
    const now = this.ctx.currentTime;
    if (now - this.lastWipeTime < 0.09) return;
    this.lastWipeTime = now;

    // Resonant bandpass friction squeak
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    const baseFreq = 850 + Math.random() * 600 + speed * 150;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq + (Math.random() - 0.5) * 400, now + 0.07);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(baseFreq, now);
    filter.Q.value = 8;

    const wipeVol = Math.min(0.12, 0.04 + speed * 0.02);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(wipeVol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.07);
  }

  // 3. Resonant Bell / Chime
  playChime(freq = 440, duration = 1.5) {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.exponentialRampToValueAtTime(0.3, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(now);
    osc.stop(now + duration);
  }

  // 4. Procedural Multi-Soundscapes
  startSoundscape(type = 'rain') {
    this.init();
    this.stopAmbient();
    this.currentTrack = type;

    if (type === 'rain') {
      this._buildRainSynth();
    } else if (type === 'ocean') {
      this._buildOceanSynth();
    } else if (type === 'bowl') {
      this._buildTibetanBowlSynth();
    } else if (type === 'fire') {
      this._buildFireplaceSynth();
    } else if (type === 'wind') {
      this._buildWindSynth();
    }
  }

  _buildRainSynth() {
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1100;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.22, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    whiteNoise.start();
    this.activeNodes.push(whiteNoise, gain, filter);
  }

  _buildOceanSynth() {
    // Pink noise buffer
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      output[i] = (b0 + b1 + b2 + white * 0.5362) * 0.15;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 350;
    filter.Q.value = 2.5;

    // LFO to sweep filter like ocean waves rhythm
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.12; // 8s wave swell
    lfoGain.gain.value = 280;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    lfo.start();
    this.activeNodes.push(noise, lfo, gain, filter, lfoGain);
  }

  _buildTibetanBowlSynth() {
    // 432Hz Harmonic drone
    const freqs = [432, 864, 1296];
    const gains = [0.15, 0.06, 0.02];

    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f + (idx === 0 ? 0.4 : 0), this.ctx.currentTime); // gentle beating
      gain.gain.setValueAtTime(gains[idx], this.ctx.currentTime);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.activeNodes.push(osc, gain);
    });
  }

  _buildFireplaceSynth() {
    // Low frequency warm rumble
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.2;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    this.activeNodes.push(noise, filter, gain);

    // Procedural random crackle pops
    const crackleInterval = setInterval(() => {
      if (!this.currentTrack || this.currentTrack !== 'fire') {
        clearInterval(crackleInterval);
        return;
      }
      if (Math.random() > 0.4) {
        const popOsc = this.ctx.createOscillator();
        const popGain = this.ctx.createGain();
        popOsc.type = 'square';
        popOsc.frequency.setValueAtTime(200 + Math.random() * 800, this.ctx.currentTime);
        popGain.gain.setValueAtTime(0.04 + Math.random() * 0.06, this.ctx.currentTime);
        popGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.02);
        popOsc.connect(popGain);
        popGain.connect(this.masterGain);
        popOsc.start();
        popOsc.stop(this.ctx.currentTime + 0.02);
      }
    }, 150);
  }

  _buildWindSynth() {
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.25;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 500;
    filter.Q.value = 3.0;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.2;
    lfoGain.gain.value = 250;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.25, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    lfo.start();
    this.activeNodes.push(noise, lfo, gain, filter, lfoGain);
  }

  stopAmbient() {
    this.activeNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch(e) {}
    });
    this.activeNodes = [];
    this.currentTrack = null;
  }
}

const ambientSynth = new AmbientSynth();

// ── Global Floating Soundbar Component ───────────────────────────────────
function renderSoundbar() {
  // Check if soundbar already rendered
  if (document.querySelector('.floating-soundbar')) return;

  const barHTML = `
    <div class="floating-soundbar" id="globalSoundbar">
      <button class="soundbar-play-btn" id="soundbarPlayBtn" title="Toggle Ambient Audio">
        ${Icon('play')}
      </button>
      <select class="soundbar-select" id="soundbarTrackSelect" title="Select Soundscape">
        <option value="rain">🌧️ Rain Sanctuary</option>
        <option value="ocean">🌊 Ocean Rhythms</option>
        <option value="bowl">🥣 Tibetan Bowls</option>
        <option value="fire">🪵 Cozy Fireplace</option>
        <option value="wind">💨 Wind Whisper</option>
      </select>
      <input type="range" class="soundbar-volume" id="soundbarVol" min="0" max="1" step="0.05" value="0.5" title="Audio Volume">
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', barHTML);

  const playBtn = document.getElementById('soundbarPlayBtn');
  const select = document.getElementById('soundbarTrackSelect');
  const vol = document.getElementById('soundbarVol');
  let isPlaying = false;

  playBtn.addEventListener('click', () => {
    if (!isPlaying) {
      ambientSynth.startSoundscape(select.value);
      playBtn.innerHTML = Icon('stop');
      isPlaying = true;
      showToast(`${Icon('music')} Playing ${select.options[select.selectedIndex].text}`);
    } else {
      ambientSynth.stopAmbient();
      playBtn.innerHTML = Icon('play');
      isPlaying = false;
    }
  });

  select.addEventListener('change', () => {
    if (isPlaying) {
      ambientSynth.startSoundscape(select.value);
      showToast(`${Icon('music')} Switched to ${select.options[select.selectedIndex].text}`);
    }
  });

  vol.addEventListener('input', () => {
    ambientSynth.setMasterVolume(parseFloat(vol.value));
  });
}

// ── Toast Notification ───────────────────────────────────────────────────
function showToast(message) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; bottom: 85px; right: 24px; z-index: 9999;
    background: rgba(18, 24, 38, 0.92); backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.22); color: #fff;
    padding: 10px 20px; border-radius: 30px; font-family: var(--font-serif);
    font-size: 0.85rem; letter-spacing: 0.08em;
    box-shadow: 0 10px 30px rgba(0,0,0,0.6);
    animation: fadeIn 0.3s ease;
    display: flex; align-items: center; gap: 8px; pointer-events: none;
  `;
  toast.innerHTML = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  renderNavbar();
  renderSoundbar();
});
