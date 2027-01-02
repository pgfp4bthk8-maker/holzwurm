// Bildschirm beim Bauen anlassen (Screen Wake Lock). Ohne Unterstützung passiert einfach nichts.

let want = false;
let lock = null;
let busy = false;

async function update() {
  if (busy || !('wakeLock' in navigator)) return;
  const on = want && document.visibilityState === 'visible';
  if (on === !!lock) return;
  busy = true;
  try {
    if (on) {
      const l = await navigator.wakeLock.request('screen');
      lock = l;
      // Das Gerät gibt die Sperre selbst frei, wenn die App in den Hintergrund geht
      l.addEventListener('release', () => { if (lock === l) lock = null; });
    } else {
      const l = lock;
      lock = null;
      await l.release();
    }
    busy = false;
    update(); // inzwischen umentschieden?
  } catch (e) {
    busy = false; // zum Beispiel Stromsparmodus: nicht schlimm
  }
}

export function keepAwake(on) {
  want = on;
  update();
}

document.addEventListener('visibilitychange', update);
