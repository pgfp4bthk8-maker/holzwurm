// Trocknungs-Uhr: Anzeige der Restzeit und ein freundlicher Ton am Ende.
// Gespeichert wird nur der Endzeitpunkt (js/store.js), deshalb übersteht die Uhr ein Neuladen.

let ctx = null;

/** Muss bei einem Fingertipp aufgerufen werden, sonst erlaubt das iPad keinen Ton. */
export function unlockSound() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    if (!ctx) ctx = new AC();
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  } catch (e) { /* kein Ton: die Anzeige reicht */ }
}

export function chime() {
  if (!ctx || ctx.state !== 'running') return;
  const t0 = ctx.currentTime + 0.05;
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const t = t0 + i * 0.28;
    o.type = 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.75);
  });
}

/** Restzeit als „29:05“ oder „1:00:00“. */
export function fmtLeft(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const two = n => String(n).padStart(2, '0');
  return h ? `${h}:${two(m)}:${two(s % 60)}` : `${m}:${two(s % 60)}`;
}
