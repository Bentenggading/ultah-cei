let musicPlaying = false;
let audioCtx = null;
let activeSources = [];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  createPetals();
  setupCakeClick();
  setTimeout(spawnHearts, 1000);
});

// ===== PETALS =====
function createPetals() {
  const container = document.getElementById('petals');
  const petalEmojis = ['🌸', '🌺', '🌹', '💮', '🪷'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.fontSize = (14 + Math.random() * 12) + 'px';
    container.appendChild(p);
  }
}



// ===== CAKE CLICK =====
function setupCakeClick() {
  document.getElementById('cakeWrap').addEventListener('click', celebrate);
}

// ===== CELEBRATE =====
function celebrate() {
  burstConfetti();
  spawnHearts();
}

function burstConfetti() {
  const container = document.getElementById('confetti');
  const colors = ['#e91e8c','#f48fb1','#c2185b','#ffcb6b','#f8bbd0','#ff80ab','#d4a853','#fff176'];
  for (let i = 0; i < 100; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-bit';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (1.5 + Math.random() * 2.5) + 's';
    piece.style.animationDelay = Math.random() * 0.6 + 's';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

function spawnHearts() {
  const container = document.getElementById('hearts');
  const emojis = ['❤️', '💕', '💖', '💗', '💝', '🌹', '✨', '💞'];
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'heart-float';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      h.style.left = (5 + Math.random() * 90) + '%';
      h.style.animationDuration = (3 + Math.random() * 3) + 's';
      h.style.fontSize = (18 + Math.random() * 16) + 'px';
      container.appendChild(h);
      setTimeout(() => h.remove(), 7000);
    }, i * 180);
  }
}

// ===== MUSIC =====
function toggleMusic() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const btn = document.getElementById('btnMusic');
  const icon = document.getElementById('musicIcon');
  const label = document.getElementById('musicLabel');

  if (musicPlaying) {
    activeSources.forEach(s => { try { s.stop(); } catch(e) {} });
    activeSources = [];
    musicPlaying = false;
    icon.textContent = '♪';
    label.textContent = 'Mainkan Lagu Ulang Tahun';
    btn.classList.remove('playing');
  } else {
    playHappyBirthday();
    musicPlaying = true;
    icon.textContent = '♫';
    label.textContent = 'Sedang Memutar Musik...';
    btn.classList.add('playing');
  }
}

function playNote(freq, startTime, duration, volume = 0.15) {
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  const now = audioCtx.currentTime;

  osc.type = 'sine';
  osc.frequency.value = freq;

  gainNode.gain.setValueAtTime(0, now + startTime);
  gainNode.gain.linearRampToValueAtTime(volume, now + startTime + 0.04);
  gainNode.gain.linearRampToValueAtTime(volume * 0.8, now + startTime + duration * 0.7);
  gainNode.gain.linearRampToValueAtTime(0, now + startTime + duration - 0.04);

  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  osc.start(now + startTime);
  osc.stop(now + startTime + duration);
  activeSources.push(osc);

  // Harmonic overtone
  const osc2 = audioCtx.createOscillator();
  const g2 = audioCtx.createGain();
  osc2.type = 'sine';
  osc2.frequency.value = freq * 2;
  g2.gain.setValueAtTime(0, now + startTime);
  g2.gain.linearRampToValueAtTime(volume * 0.3, now + startTime + 0.04);
  g2.gain.linearRampToValueAtTime(0, now + startTime + duration - 0.04);
  osc2.connect(g2); g2.connect(audioCtx.destination);
  osc2.start(now + startTime); osc2.stop(now + startTime + duration);
  activeSources.push(osc2);
}

function playHappyBirthday() {
  // Happy Birthday melody (C major)
  const C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392.00, A4=440.00,
        B4=493.88, C5=523.25, D5=587.33, E5=659.25, F5=698.46, G5=783.99;

  const song = [
    // "Happy birthday to you"
    [G4, 0,    0.28], [G4, 0.3,  0.1],  [A4, 0.42, 0.38], [G4, 0.83, 0.38],
    [C5, 1.23, 0.38], [B4, 1.63, 0.7],
    // "Happy birthday to you"
    [G4, 2.45, 0.28], [G4, 2.75, 0.1],  [A4, 2.87, 0.38], [G4, 3.28, 0.38],
    [D5, 3.68, 0.38], [C5, 4.08, 0.7],
    // "Happy birthday dear ..."
    [G4, 4.9,  0.28], [G4, 5.18, 0.1],  [G5, 5.3,  0.38], [E5, 5.7,  0.38],
    [C5, 6.1,  0.38], [B4, 6.48, 0.28], [A4, 6.78, 0.7],
    // "Happy birthday to you"
    [F5, 7.6,  0.28], [F5, 7.9,  0.1],  [E5, 8.02, 0.38], [C5, 8.42, 0.38],
    [D5, 8.82, 0.38], [C5, 9.22, 1.0],
  ];

  song.forEach(([freq, start, dur]) => playNote(freq, start, dur, 0.18));

  // Auto-stop after song ends
  setTimeout(() => {
    if (musicPlaying) {
      musicPlaying = false;
      document.getElementById('btnMusic').classList.remove('playing');
      document.getElementById('musicIcon').textContent = '♪';
      document.getElementById('musicLabel').textContent = 'Mainkan Lagi';
      activeSources = [];
    }
  }, 11000);
}

// ===== PREVIEW MODAL =====
function openPreview() {
  const nameEl = document.getElementById('mainTitle');
  const msgEl  = document.getElementById('msgArea');
  const name   = (nameEl.textContent || nameEl.innerText || '').trim();
  const msg    = (msgEl.textContent  || msgEl.innerText  || '').trim();

  document.getElementById('modalName').textContent    = name || 'Nama Kamu';
  document.getElementById('modalMessage').textContent = msg  || '(Belum ada pesan)';

  // Modal photos are now statically inside the HTML
  const photosContainer = document.getElementById('modalPhotos');
  photosContainer.style.display = 'grid';

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePreview() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePreview();
});
