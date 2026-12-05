for (const picker of document.querySelectorAll('[data-concept-picker]')) {
  picker.addEventListener('change', event => { window.location.href = event.target.value; });
}

// A real card flip, with keyboard and screen-reader access to the visible face.
const flipButton = document.querySelector('[data-flip-card]');
const businessCard = document.querySelector('[data-business-card]');
function syncCardFace(flipped) {
  for (const face of document.querySelectorAll('[data-card-face]')) {
    const visible = face.dataset.cardFace === (flipped ? 'back' : 'front');
    face.setAttribute('aria-hidden', String(!visible));
    face.inert = !visible;
    for (const link of face.querySelectorAll('a')) link.tabIndex = visible ? 0 : -1;
  }
}
if (flipButton && businessCard) {
  syncCardFace(false);
  flipButton.addEventListener('click', () => {
    const flipped = businessCard.classList.toggle('is-flipped');
    flipButton.setAttribute('aria-pressed', String(flipped));
    flipButton.textContent = flipped ? 'Turn back to the front' : 'Turn the card over';
    syncCardFace(flipped);
  });
}

// The desktop uses nonmodal windows, each with a persistent file control.
let topWindow = 10;
const windows = [...document.querySelectorAll('[data-window]')];
function syncWindowControls() {
  for (const control of document.querySelectorAll('[data-open-window]')) {
    const target = document.getElementById(`window-${control.dataset.openWindow}`);
    if (target) control.setAttribute('aria-expanded', String(!target.hidden));
  }
}
for (const control of document.querySelectorAll('[data-open-window]')) {
  control.addEventListener('click', () => {
    const target = document.getElementById(`window-${control.dataset.openWindow}`);
    if (!target) return;
    target.hidden = false;
    target.style.zIndex = String(++topWindow);
    target.querySelector('[data-close-window]')?.focus({ preventScroll: true });
    if (window.matchMedia('(max-width: 800px)').matches) target.scrollIntoView({ block: 'start' });
    syncWindowControls();
  });
}
for (const control of document.querySelectorAll('[data-close-window]')) {
  control.addEventListener('click', () => {
    const target = document.getElementById(`window-${control.dataset.closeWindow}`);
    if (target) target.hidden = true;
    document.querySelector(`.desktop-files [data-open-window="${control.dataset.closeWindow}"]`)?.focus({ preventScroll: true });
    syncWindowControls();
  });
}
document.querySelector('[data-reset-windows]')?.addEventListener('click', () => {
  for (const target of windows) {
    target.removeAttribute('style');
    target.hidden = !['intro', 'piano'].includes(target.dataset.window);
  }
  syncWindowControls();
});
for (const target of windows) {
  const bar = target.querySelector('[data-window-drag]');
  target.addEventListener('pointerdown', () => { target.style.zIndex = String(++topWindow); });
  target.addEventListener('focusin', () => { target.style.zIndex = String(++topWindow); });
  bar?.addEventListener('pointerdown', event => {
    if (event.target.closest('button') || window.matchMedia('(max-width: 800px)').matches) return;
    const workspace = target.parentElement.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    const dx = event.clientX - rect.left;
    const dy = event.clientY - rect.top;
    bar.setPointerCapture(event.pointerId);
    const move = e => {
      target.style.left = `${Math.max(0, Math.min(workspace.width - rect.width, e.clientX - workspace.left - dx))}px`;
      target.style.top = `${Math.max(0, Math.min(workspace.height - rect.height, e.clientY - workspace.top - dy))}px`;
    };
    const stop = () => {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', stop);
      bar.removeEventListener('pointercancel', stop);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
  });
}

// Notes are synthesized only after the visitor plays a key; nothing autoplays.
let audioContext;
for (const key of document.querySelectorAll('[data-note]')) {
  key.addEventListener('click', async () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioContext ||= new AudioContext();
    await audioContext.resume();
    const now = audioContext.currentTime;
    const frequency = 440 * 2 ** ((Number(key.dataset.note) - 69) / 12);
    const gain = audioContext.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(.16, now + .012);
    gain.gain.exponentialRampToValueAtTime(.001, now + 1.15);
    gain.connect(audioContext.destination);
    for (const [multiple, amplitude] of [[1,1], [2,.2], [3,.08]]) {
      const oscillator = audioContext.createOscillator();
      const harmonicGain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency * multiple;
      harmonicGain.gain.value = amplitude;
      oscillator.connect(harmonicGain);
      harmonicGain.connect(gain);
      oscillator.start(now);
      oscillator.stop(now + 1.2);
    }
    key.classList.add('is-playing');
    setTimeout(() => key.classList.remove('is-playing'), 250);
  });
}
