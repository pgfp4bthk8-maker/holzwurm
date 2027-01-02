// Fortschritt im Browser (localStorage), ohne Konto und ohne Namen.
// Aufbau: { v, done: { projektId: [schrittId, …] }, badges: { abzeichenId: 'JJJJ-MM-TT' },
//           checks: { projektId: 'JJJJ-MM-TT' },
//           last: 'projektId' (zuletzt gebaut, seit 0.5.0),
//           mat: { projektId: ['Zeile der Materialliste', …] } (bereitgelegt, seit 0.5.0),
//           timers: { 'projektId/schrittId': Endzeit in ms } (Trocknungs-Uhr, seit 0.5.0) }
// Neue Felder nur ergänzen und so lesen, dass sie fehlen dürfen.

import { PROJECTS, BADGES, projectById } from './data.js';

const KEY = 'holzwurm';

export function today() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function fresh() {
  return { v: 1, done: {}, badges: {}, checks: {}, last: '', mat: {}, timers: {} };
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object') {
      return {
        ...fresh(), ...s, done: s.done || {}, badges: s.badges || {}, checks: s.checks || {},
        last: s.last || '', mat: s.mat || {}, timers: s.timers || {},
      };
    }
  } catch (e) { /* kaputter Eintrag: frisch anfangen */ }
  return fresh();
}

let state = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* Speicher voll oder privat */ }
}

// ---- Schritte ----

export function isDone(pid, sid) {
  return (state.done[pid] || []).includes(sid);
}

export function doneCount(pid) {
  const p = projectById(pid);
  if (!p) return 0;
  return p.steps.filter(s => isDone(pid, s.id)).length;
}

export function isFinished(pid) {
  const p = projectById(pid);
  return !!p && doneCount(pid) === p.steps.length;
}

/** Erster noch offener Schritt (Index ab 0), sonst 0. */
export function nextOpen(pid) {
  const p = projectById(pid);
  const i = p.steps.findIndex(s => !isDone(pid, s.id));
  return i < 0 ? 0 : i;
}

/** Schritt abhaken oder zurücknehmen. Gibt neu verdiente Abzeichen-IDs zurück. */
export function setDone(pid, sid, on) {
  const list = (state.done[pid] || []).filter(x => x !== sid);
  if (on) {
    list.push(sid);
    state.last = pid;
  }
  state.done[pid] = list;
  const earned = [];
  if (on) {
    const step = projectById(pid).steps.find(s => s.id === sid);
    if (step && step.ampel !== 'rot') {
      for (const t of step.tools) if (award('t-' + t, false)) earned.push('t-' + t);
    }
    if (isFinished(pid) && award('p-' + pid, false)) earned.push('p-' + pid);
  }
  save();
  return earned;
}

// ---- Start-Check (gilt einen Tag lang) ----

export function checkedToday(pid) {
  return state.checks[pid] === today();
}

export function setChecked(pid) {
  state.checks[pid] = today();
  const earned = award('sicher', false) ? ['sicher'] : [];
  const p = projectById(pid);
  if (p && p.pro && award('maschinen', false)) earned.push('maschinen');
  save();
  return earned;
}

// ---- Abzeichen ----

export function hasBadge(id) {
  return !!state.badges[id];
}

export function badgeDate(id) {
  return state.badges[id] || '';
}

export function badgeCount() {
  return BADGES.filter(b => hasBadge(b.id)).length;
}

function award(id, doSave = true) {
  if (state.badges[id]) return false;
  state.badges[id] = today();
  if (doSave) save();
  return true;
}

/** Projekt, an dem zuletzt gebaut wurde und das noch nicht fertig ist. */
export function inProgress() {
  const open = PROJECTS.filter(p => doneCount(p.id) > 0 && !isFinished(p.id));
  return open.find(p => p.id === state.last) || open[0] || null;
}

// ---- Materialliste (abgehakt wird über den Text der Zeile) ----

export function hasMaterial(pid, line) {
  return (state.mat[pid] || []).includes(line);
}

export function setMaterial(pid, lines, on) {
  const rest = (state.mat[pid] || []).filter(x => !lines.includes(x));
  state.mat[pid] = on ? rest.concat(lines) : rest;
  save();
}

// ---- Trocknungs-Uhr ----

const timerKey = (pid, sid) => pid + '/' + sid;

/** Endzeit in Millisekunden oder 0. */
export function timerEnd(pid, sid) {
  return Number(state.timers[timerKey(pid, sid)]) || 0;
}

export function startTimer(pid, sid, minutes) {
  state.timers[timerKey(pid, sid)] = Date.now() + minutes * 60000;
  save();
}

export function stopTimer(pid, sid) {
  delete state.timers[timerKey(pid, sid)];
  save();
}

/** Alle laufenden oder abgelaufenen Uhren, die nächste zuerst. */
export function timers() {
  const out = [];
  for (const key of Object.keys(state.timers)) {
    const [pid, sid] = key.split('/');
    const p = projectById(pid);
    const n = p ? p.steps.findIndex(s => s.id === sid) + 1 : 0;
    const end = timerEnd(pid, sid);
    if (n && end) out.push({ p, n, s: p.steps[n - 1], end });
  }
  return out.sort((a, b) => a.end - b.end);
}

// ---- Fortschritt sichern und einspielen ----

export function exportData() {
  const { done, badges, checks, last, mat } = state;
  return JSON.stringify({ app: 'holzwurm', v: 1, saved: today(), done, badges, checks, last, mat }, null, 1);
}

const ID = /^[a-z0-9-]{1,40}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

function cleanMap(obj, okValue) {
  const out = {};
  if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj)) {
      const v = okValue(obj[k]);
      if (ID.test(k) && v) out[k] = v;
    }
  }
  return out;
}
const asDay = v => (DAY.test(v) ? v : null);
const asList = ok => v => (Array.isArray(v) ? v.filter(ok) : null);

/** Liest eine Sicherung und prüft sie. Gibt null zurück, wenn es keine Holzwurm-Datei ist. */
export function readBackup(text) {
  let d;
  try { d = JSON.parse(text); } catch (e) { return null; }
  if (!d || d.app !== 'holzwurm' || typeof d.done !== 'object') return null;
  const b = {
    saved: asDay(d.saved) || '',
    done: cleanMap(d.done, asList(x => typeof x === 'string' && ID.test(x))),
    badges: cleanMap(d.badges, asDay),
    checks: cleanMap(d.checks, asDay),
    mat: cleanMap(d.mat, asList(x => typeof x === 'string' && x.length < 300)),
    last: ID.test(d.last) ? d.last : '',
  };
  b.steps = Object.keys(b.done).reduce((n, k) => n + b.done[k].length, 0);
  b.medals = Object.keys(b.badges).length;
  return b;
}

/** Führt eine geprüfte Sicherung mit dem Stand auf diesem Gerät zusammen. Es geht nichts verloren. */
export function mergeBackup(b) {
  const union = (x, y) => [...new Set([...(x || []), ...(y || [])])];
  for (const k of Object.keys(b.done)) state.done[k] = union(state.done[k], b.done[k]);
  for (const k of Object.keys(b.mat)) state.mat[k] = union(state.mat[k], b.mat[k]);
  // Abzeichen: das frühere Datum gilt. Start-Check: das spätere.
  for (const k of Object.keys(b.badges)) if (!state.badges[k] || b.badges[k] < state.badges[k]) state.badges[k] = b.badges[k];
  for (const k of Object.keys(b.checks)) if (!state.checks[k] || b.checks[k] > state.checks[k]) state.checks[k] = b.checks[k];
  if (!state.last) state.last = b.last;
  // Beide Hälften zusammen können ein Projekt fertig machen
  for (const p of PROJECTS) if (isFinished(p.id)) award('p-' + p.id, false);
  save();
}

export function resetAll() {
  state = fresh();
  save();
}
