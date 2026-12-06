// Fortschritt im Browser (localStorage), ohne Konto und ohne Namen.
// Aufbau: { v, done: { projektId: [schrittId, …] }, badges: { abzeichenId: 'JJJJ-MM-TT' },
//           checks: { projektId: 'JJJJ-MM-TT' } }
// Neue Felder nur ergänzen und so lesen, dass sie fehlen dürfen.

import { PROJECTS, projectById } from './data.js';

const KEY = 'holzwurm';

export function today() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function fresh() {
  return { v: 1, done: {}, badges: {}, checks: {} };
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object') {
      return { ...fresh(), ...s, done: s.done || {}, badges: s.badges || {}, checks: s.checks || {} };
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
  if (on) list.push(sid);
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
  return Object.keys(state.badges).length;
}

function award(id, doSave = true) {
  if (state.badges[id]) return false;
  state.badges[id] = today();
  if (doSave) save();
  return true;
}

/** Projekt, an dem zuletzt gebaut wurde und das noch nicht fertig ist. */
export function inProgress() {
  return PROJECTS.find(p => doneCount(p.id) > 0 && !isFinished(p.id)) || null;
}

export function resetAll() {
  state = fresh();
  save();
}
