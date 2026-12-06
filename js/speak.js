// Vorlesen mit der eingebauten Stimme des Geräts (Web Speech API).
// Ein Tipp auf denselben Knopf hält an. Ohne Unterstützung werden keine Knöpfe gezeigt.

let current = null;

export function canSpeak() {
  return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

function germanVoice() {
  const voices = speechSynthesis.getVoices();
  const de = voices.filter(v => /^de([-_]|$)/i.test(v.lang));
  return de.find(v => /^de[-_]DE/i.test(v.lang) && v.localService) || de.find(v => /^de[-_]DE/i.test(v.lang)) || de[0] || null;
}

// Zeichen, die die Stimme sonst seltsam liest
function tidy(text) {
  return text
    .replace(/(\d)\s*×\s*(\d)/g, '$1 mal $2')
    .replace(/•/g, '')
    .replace(/!/g, '! ');
}

export function speak(text, btn) {
  if (!canSpeak()) return;
  const same = current && current === btn;
  stop();
  if (same) return;
  const u = new SpeechSynthesisUtterance(tidy(text));
  u.lang = 'de-DE';
  const v = germanVoice();
  if (v) u.voice = v;
  u.rate = 0.92;
  u.pitch = 1.05;
  current = btn;
  if (btn) btn.classList.add('on');
  const end = () => {
    if (current === btn) {
      current = null;
      if (btn) btn.classList.remove('on');
    }
  };
  u.onend = end;
  u.onerror = end;
  speechSynthesis.speak(u);
}

export function stop() {
  if (canSpeak()) speechSynthesis.cancel();
  if (current) current.classList.remove('on');
  current = null;
}

// Manche Browser laden die Stimmen erst nach einem Moment
if (canSpeak()) speechSynthesis.getVoices();
