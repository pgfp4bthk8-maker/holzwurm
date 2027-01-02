// Holzwurm – Einstieg, Hash-Router und alle Ansichten.

import { PROJECTS, TOOLS, BADGES, AMPEL, CHECK_ITEMS, MACHINE_CHECK_ITEMS, toolById, projectById, badgeById } from './data.js';
import { art, toolArt } from './art.js';
import * as store from './store.js';
import { speak, stop, canSpeak } from './speak.js';
import { keepAwake } from './wake.js';
import { unlockSound, chime, fmtLeft } from './timer.js';

export const APP_VERSION = '0.5.0';

const app = document.getElementById('app');
const head = document.getElementById('head');

// Texte der Vorlese-Knöpfe der aktuellen Seite
let says = [];
// Zustand, der nur bis zum Neuladen gilt
const ui = { checks: {}, flash: '' };

// ---------- kleine Bausteine ----------

function sayBtn(text, label = 'Vorlesen') {
  if (!canSpeak()) return '';
  says.push(text);
  return `<button class="speak" data-say="${says.length - 1}"><span class="play">🔊 ${label}</span><span class="stop">⏹ Stopp</span></button>`;
}

function ampelTag(k) {
  return `<span class="ampel a-${k}"><span class="light" aria-hidden="true"></span>${AMPEL[k].label}</span>`;
}

function ampelDot(k) {
  return `<span class="adot a-${k}" title="${AMPEL[k].label}" aria-label="${AMPEL[k].label}"></span>`;
}

function toolChip(id, from) {
  const t = toolById(id);
  const q = from ? '?von=' + encodeURIComponent(from) : '';
  return `<a class="chip" href="#/werkzeug/${id}${q}"><span class="chipart">${toolArt(id)}</span>${t.name}</a>`;
}

function adultBox(text) {
  return text ? `<details class="adult"><summary>👤 Für Erwachsene</summary><p>${text}</p></details>` : '';
}

function level(n) {
  let s = '';
  for (let i = 1; i <= 3; i++) s += `<span class="${i <= n ? 'on' : ''}"></span>`;
  return `<span class="level" aria-hidden="true">${s}</span>`;
}

function medal(b) {
  const inner = b.tool ? toolArt(b.tool) : b.art ? art(b.art) : art('hugo-check');
  return `<div class="medal${b.tool ? ' is-tool' : ''}"><div class="medal-in">${inner}</div></div>`;
}

function fmtDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${+d}.${+m}.${y}`;
}

function progressBar(p) {
  const done = store.doneCount(p.id);
  if (store.isFinished(p.id)) return '<p class="progress-text done">✓ Fertig gebaut!</p>';
  if (!done) return '';
  const pct = Math.round((done / p.steps.length) * 100);
  return `<div class="bar"><span style="width:${pct}%"></span></div><p class="progress-text">${done} von ${p.steps.length} Schritten</p>`;
}

function stepHref(p, idx) {
  return store.checkedToday(p.id) ? `#/projekt/${p.id}/${idx + 1}` : `#/projekt/${p.id}`;
}

// Profi-Projekte haben zusätzlich den Maschinen-Check
function checkItems(p) {
  return p.pro ? CHECK_ITEMS.concat(MACHINE_CHECK_ITEMS) : CHECK_ITEMS;
}

function listHref(p) {
  return p.pro ? '#/profi' : '#/projekte';
}

// Materialliste in Gruppen: eine Zeile, die auf „:“ endet, gehört mit ihren „•“-Zeilen zusammen.
// Abgehakt werden die einzelnen Zeilen, die Überschrift einer Gruppe schaltet alle auf einmal.
function materialGroups(p) {
  const groups = [];
  for (const line of p.material) {
    const g = groups[groups.length - 1];
    if (line.startsWith('•') && g) g.subs.push(line);
    else groups.push({ line, subs: [] });
  }
  return groups;
}

function materialLines(p) {
  return materialGroups(p).reduce((all, g) => all.concat(g.subs.length ? g.subs : [g.line]), []);
}

function materialList(p) {
  let i = 0;
  const item = (line, lines, sub) => {
    const on = lines.every(l => store.hasMaterial(p.id, l));
    return `<li class="${sub ? 'sub' : ''}"><button class="matitem${on ? ' on' : ''}" data-mat="${i++}" aria-pressed="${on}">
      <span class="tick" aria-hidden="true">✓</span><span>${line.replace(/^•\s*/, '')}</span></button></li>`;
  };
  return `<ul class="material">${materialGroups(p).map(g =>
    item(g.line, g.subs.length ? g.subs : [g.line], false) + g.subs.map(s => item(s, [s], true)).join('')).join('')}</ul>`;
}

// Welche Zeilen ein Knopf der Materialliste schaltet, in der Reihenfolge der Knöpfe
function materialTargets(p) {
  return materialGroups(p).reduce((all, g) => all.concat([g.subs.length ? g.subs : [g.line]], g.subs.map(s => [s])), []);
}

function materialCount(p) {
  const lines = materialLines(p);
  const n = lines.filter(l => store.hasMaterial(p.id, l)).length;
  const left = lines.length - n;
  return {
    n,
    left,
    text: left ? `${n} von ${lines.length} liegen bereit.` : '✓ Alles liegt bereit!',
    hint: `🪵 Auf der Materialliste ${left === 1 ? 'ist noch 1 Punkt' : `sind noch ${left} Punkte`} offen. Habt ihr alles?`,
  };
}

function projectCards(list) {
  return `<div class="list">${list.map(p => `
    <a class="card project" href="#/projekt/${p.id}">
      <div class="thumb">${art(p.art)}</div>
      <div class="info"><h2>${p.name}</h2>
        <p class="meta">${level(p.level)} ${p.levelText} · ${p.time}</p>
        <p>${p.intro}</p>${progressBar(p)}</div>
    </a>`).join('')}</div>`;
}

const KIDS = PROJECTS.filter(p => !p.pro);
// Profi-Projekte nach Schwierigkeit sortiert (bei gleicher Stufe in der Reihenfolge aus data.js)
const PROS = PROJECTS.filter(p => p.pro).sort((a, b) => a.level - b.level);

// ---------- Ansichten ----------
// Jede Ansicht liefert { title, back, html } oder null (wenn sie umgeleitet hat).

function viewHome() {
  const going = store.inProgress();
  const n = store.badgeCount();
  const hello = 'Hallo, ich bin Hugo, der Holzwurm! Ich wohne im Holz und kenne mich richtig gut damit aus. Komm, wir bauen zusammen etwas Tolles!';
  let cont = '';
  if (going) {
    const i = store.nextOpen(going.id);
    cont = `<a class="card continue" href="${stepHref(going, i)}">
      <div class="thumb">${art(going.art)}</div>
      <div class="info"><p class="kicker">Weiterbauen</p><h2>${going.name}</h2><p>Schritt ${i + 1} von ${going.steps.length}</p></div>
      <span class="go" aria-hidden="true">▶</span></a>`;
  }
  return {
    title: 'Holzwurm',
    html: `<section class="hello">
        <div class="hugo">${art('hugo')}</div>
        <div class="bubble"><p>Hallo, ich bin <strong>Hugo</strong>, der Holzwurm! Ich wohne im Holz und kenne mich richtig gut damit aus. Komm, wir bauen zusammen etwas Tolles!</p>${sayBtn(hello)}</div>
      </section>
      ${cont}
      <nav class="tiles">
        <a class="card tile" href="#/projekte"><div class="thumb">${art('nest')}</div><h2>Bauen</h2><p>${KIDS.length} Projekte</p></a>
        <a class="card tile pro" href="#/profi"><div class="thumb">${art('katapult')}</div><h2>Profi-Werkstatt</h2><p>Mit Maschinen · ab ca. 10</p></a>
        <a class="card tile" href="#/werkzeuge"><div class="thumb tool">${toolArt('saege')}</div><h2>Werkzeuge</h2><p>${TOOLS.length} Werkzeug-Karten</p></a>
        <a class="card tile" href="#/abzeichen"><div class="thumb">${medal(badgeById('sicher'))}</div><h2>Abzeichen</h2><p>${n} von ${BADGES.length}</p></a>
      </nav>
      <p class="adultlink"><a href="#/erwachsene">👤 Für Erwachsene</a></p>`,
  };
}

function viewProjects() {
  return {
    title: 'Bauen',
    back: '#/',
    html: `<h1 class="pagetitle">Was möchtest du bauen?</h1>
      ${projectCards(KIDS)}
      <a class="card prolink" href="#/profi"><span class="prolink-art">${toolArt('stichsaege')}</span>
        <span><strong>Schon richtig geübt?</strong><br>In der Profi-Werkstatt baust du mit Maschinen.</span>
        <span class="go" aria-hidden="true">▶</span></a>`,
  };
}

function viewProfi() {
  const intro = 'Willkommen in der Profi-Werkstatt! Hier baust du mit Maschinen: Stichsäge, Bohrmaschine, Schwingschleifer und Akkubohrer. Das ist etwas für Kinder, die schon geübt sind, und immer nur mit einem Erwachsenen direkt daneben. Die Kappsäge und die Kantenfräse bedient nur der Erwachsene.';
  return {
    title: 'Profi-Werkstatt',
    back: '#/',
    html: `<section class="hello">
        <div class="hugo">${art('hugo-profi')}</div>
        <div class="bubble"><p>${intro}</p>${sayBtn(intro)}</div>
      </section>
      <section class="box warn"><h2>⚙️ Bevor du loslegst</h2>
        <p>Vor jedem Projekt kommt zum Start-Check noch der <strong>Maschinen-Check</strong> dazu. Bei jeder Maschine zeigt dir die Ampel, wer sie bedient.</p>
        <div class="legend">${Object.keys(AMPEL).map(ampelTag).join('')}</div>
      </section>
      ${projectCards(PROS)}`,
  };
}

function viewProject(id) {
  const p = projectById(id);
  if (!p) return viewNotFound();
  const items = checkItems(p);
  const checked = store.checkedToday(id);
  if (checked) ui.checks[id] = items.map(() => true);
  else if (!ui.checks[id] || ui.checks[id].every(Boolean)) ui.checks[id] = items.map(() => false);
  const marks = ui.checks[id];
  const allOk = marks.every(Boolean);
  const done = store.doneCount(id);
  const finished = store.isFinished(id);
  const startIdx = store.nextOpen(id);
  const flash = ui.flash;
  ui.flash = '';
  const startLabel = done > 0 && !finished ? `Weiterbauen bei Schritt ${startIdx + 1} ▶` : 'Los geht’s! ▶';
  const mat = materialCount(p);
  const checkLi = (c, i) => `
          <li><button class="checkitem${marks[i] ? ' on' : ''}" data-check="${i}" aria-pressed="${marks[i]}">
            <span class="tick" aria-hidden="true">✓</span><span class="ci" aria-hidden="true">${c.icon}</span><span>${c.text}</span></button></li>`;
  const n0 = CHECK_ITEMS.length;
  const checkLists = `<ul class="checklist">${CHECK_ITEMS.map((c, i) => checkLi(c, i)).join('')}</ul>` +
    (p.pro ? `<h3 class="checksub">⚙️ Maschinen-Check</h3>
        <ul class="checklist">${MACHINE_CHECK_ITEMS.map((c, i) => checkLi(c, n0 + i)).join('')}</ul>` : '');

  return {
    title: p.name,
    back: listHref(p),
    html: `<section class="phead">
        <div class="bigart card">${art(p.art)}</div>
        <div><h1>${p.name}</h1>
          <p class="meta">${level(p.level)} ${p.levelText} · ${p.time}</p>
          <p class="lead">${p.intro}</p>${sayBtn(p.name + '. ' + p.intro)}
          ${progressBar(p)}
          <p class="quick">${checked
    ? `<button class="btn big primary" data-start>${startLabel}</button>`
    : '<button class="btn primary" data-tocheck>Zum Start-Check ▼</button>'}</p></div>
      </section>
      ${flash ? `<p class="flash">${flash}</p>` : ''}
      <section class="box"><h2>🪵 Das brauchst du</h2>
        <p class="small">Tipp an, was schon bereitliegt. <strong id="matcount">${mat.text}</strong></p>
        ${materialList(p)}
        <p class="matreset"${mat.n ? '' : ' hidden'}><button class="linkbtn" data-matreset>Alle Haken wegnehmen</button></p>
        ${adultBox(p.adult)}
      </section>
      <section class="box"><h2>🧰 Werkzeug</h2>
        <p class="small">Tipp auf ein Werkzeug, dann erklärt Hugo es dir.</p>
        <div class="chips">${p.tools.map(t => toolChip(t, 'projekt/' + id)).join('')}</div>
      </section>
      <section class="box"><h2>🚦 Die Ampel</h2>
        <p>An jedem Schritt siehst du, wer ihn macht:</p>
        <div class="legend">${Object.keys(AMPEL).map(ampelTag).join('')}</div>
      </section>
      <section class="box check" id="check">
        <div class="checkhead"><div class="hugo-s">${art('hugo-check')}</div>
          <div><h2>Start-Check</h2><p>Bevor es losgeht, hakt ihr zusammen alles ab.</p></div></div>
        ${checked ? '<p class="ok">✓ Heute schon gecheckt.</p>' : ''}
        ${checkLists}
        ${done ? '' : `<p class="hint" id="mathint"${mat.left ? '' : ' hidden'}>${mat.hint}</p>`}
        <button class="btn big primary" data-start ${allOk ? '' : 'disabled'}>${startLabel}</button>
        <p class="hint" id="checkhint"${allOk ? ' hidden' : ''}>Erst alles abhaken, dann geht es los.</p>
      </section>
      <section class="box"><h2>📋 Alle Schritte</h2>
        <ol class="steplist">${p.steps.map((s, i) => {
          const d = store.isDone(id, s.id);
          const inner = `${ampelDot(s.ampel)}<span>${s.title}</span>${d ? '<span class="tickmark">✓</span>' : ''}`;
          return `<li class="${d ? 'done' : ''}">${checked ? `<a href="#/projekt/${id}/${i + 1}">${inner}</a>` : `<span class="row">${inner}</span>`}</li>`;
        }).join('')}</ol>
      </section>`,
  };
}

function viewStep(id, n) {
  const p = projectById(id);
  const s = p && p.steps[n - 1];
  if (!s) return viewNotFound();
  if (!store.checkedToday(id)) {
    ui.flash = 'Erst den Start-Check machen, dann geht es los!';
    location.replace('#/projekt/' + id);
    return null;
  }
  const done = store.isDone(id, s.id);
  const dots = p.steps.map((st, k) => {
    const d = store.isDone(id, st.id);
    return `<a class="dot${d ? ' done' : ''}${k === n - 1 ? ' cur' : ''}" href="#/projekt/${id}/${k + 1}" aria-label="Schritt ${k + 1}">${d ? '✓' : k + 1}</a>`;
  }).join('');
  const picture = art(s.art) || (s.tools[0] ? toolArt(s.tools[0]) : art('hugo'));

  return {
    title: p.name,
    back: '#/projekt/' + id,
    html: `<nav class="dots" aria-label="Schritte">${dots}</nav>
      <article class="step">
        <div class="stepart card">${picture}</div>
        <div class="steptext">
          <p class="stepnum">Schritt ${n} von ${p.steps.length}</p>
          <h1>${s.title}</h1>
          ${ampelTag(s.ampel)}
          <p class="big">${s.text}</p>
          ${sayBtn(s.title + '. ' + AMPEL[s.ampel].label + '. ' + s.text)}
          ${s.tools.length ? `<div class="chips">${s.tools.map(t => toolChip(t, `projekt/${id}/${n}`)).join('')}</div>` : ''}
          ${s.wait ? `<div class="timer" id="timer">${timerBox(p, s)}</div>` : ''}
          ${adultBox(s.adult)}
        </div>
      </article>
      <div class="stepnav">
        ${n > 1 ? `<a class="btn" href="#/projekt/${id}/${n - 1}">◀ Zurück</a>` : `<a class="btn" href="#/projekt/${id}">◀ Übersicht</a>`}
        ${done ? '<button class="btn big primary" data-next>Weiter ▶</button>' : '<button class="btn big primary" data-done>✓ Geschafft!</button>'}
      </div>
      ${done ? '<p class="undo">✓ Erledigt. <button class="linkbtn" data-undo>Doch noch nicht fertig? Haken wegnehmen</button></p>' : ''}`,
  };
}

// Trocknungs-Uhr im Schritt. `wait` im Schritt: { min, kind: 'leim' | 'oel' }
const WAIT_DONE = {
  leim: 'Der Leim hält jetzt, ihr könnt vorsichtig weiterbauen. Ganz fest ist er erst nach einem Tag.',
  oel: 'Jetzt wischt ihr das übrige Öl mit dem Lappen ab.',
};

function minText(min) {
  return min === 60 ? '1 Stunde' : `${min} Minuten`;
}

function timerBox(p, s) {
  const end = store.timerEnd(p.id, s.id);
  if (!end) {
    return `<button class="btn" data-timer>⏱ Uhr stellen: ${minText(s.wait.min)}</button>
      <p class="small">Hugo passt auf die Zeit auf. Er meldet sich, solange die App offen ist.</p>`;
  }
  return `<div class="hugo-s">${art('hugo')}</div>
    <div><p class="clock" data-end="${end}">${fmtLeft(end - Date.now())}</p>
      <button class="linkbtn" data-timerstop>Uhr anhalten</button></div>`;
}

function viewFinish(id) {
  const p = projectById(id);
  if (!p) return viewNotFound();
  if (!store.isFinished(id)) {
    location.replace('#/projekt/' + id);
    return null;
  }
  const b = badgeById('p-' + id);
  const text = `Super gemacht! Du hast ${p.yours} gebaut. Dafür bekommst du das Abzeichen ${b.name}. Ich bin richtig stolz auf dich!`;
  return {
    title: p.name,
    back: '#/projekt/' + id,
    html: `<section class="finish">
        <div class="confetti" aria-hidden="true">🎉</div>
        <div class="bigart card">${art(p.art)}</div>
        <h1>Super gemacht!</h1>
        <p class="lead">Du hast ${p.yours} gebaut. Hugo ist richtig stolz auf dich!</p>
        ${sayBtn(text)}
        <div class="medalcard got">${medal(b)}<h3>${b.name}</h3></div>
        <div class="btnrow">
          <a class="btn big primary" href="${listHref(p)}">Noch etwas bauen</a>
          <a class="btn big" href="#/abzeichen">Meine Abzeichen</a>
        </div>
      </section>`,
  };
}

function viewTools() {
  return {
    title: 'Werkzeuge',
    back: '#/',
    html: `<h1 class="pagetitle">Werkzeug-Karten</h1>
      <p class="lead">Tipp auf ein Werkzeug. Hugo erklärt dir, was es kann und worauf du aufpasst.</p>
      ${toolGrid(TOOLS.filter(t => !t.pro))}
      <h2 class="groupttl">⚙️ Profi-Werkstatt</h2>
      <p>Maschinen für geübte Kinder, immer mit einem Erwachsenen.</p>
      ${toolGrid(TOOLS.filter(t => t.pro))}`,
  };
}

function toolGrid(list) {
  return `<div class="toolgrid">${list.map(t => `
    <a class="card toolcard" href="#/werkzeug/${t.id}">
      <div class="ticon">${toolArt(t.id, t.name)}</div><h2>${t.name}</h2>
      ${store.hasBadge('t-' + t.id) ? '<span class="got" title="Abzeichen verdient">🏅</span>' : ''}
    </a>`).join('')}</div>`;
}

function viewTool(id, from) {
  const t = toolById(id);
  if (!t) return viewNotFound();
  const used = PROJECTS.filter(p => p.tools.includes(id));
  return {
    title: t.name,
    back: from ? '#/' + from : '#/werkzeuge',
    html: `<section class="toolhead">
        <div class="ticon big card">${toolArt(id, t.name)}</div>
        <div><h1>${t.name}</h1>${sayBtn(`${t.name}. ${t.what} ${t.how} Pass auf! ${t.careful}`, 'Alles vorlesen')}</div>
      </section>
      <section class="box"><h2>🤔 Was ist das?</h2><p class="big">${t.what}</p>${sayBtn(t.what)}</section>
      <section class="box"><h2>✋ So geht’s</h2><p class="big">${t.how}</p>${sayBtn(t.how)}</section>
      <section class="box warn"><h2>⚠️ Pass auf!</h2><p class="big">${t.careful}</p>${sayBtn(t.careful)}</section>
      ${adultBox(t.adult)}
      <section class="box"><h2>Das brauchst du für</h2>
        <div class="chips">${used.map(p => `<a class="chip" href="#/projekt/${p.id}"><span class="chipart">${art(p.art)}</span>${p.name}</a>`).join('')}</div>
      </section>
      ${from ? `<div class="stepnav"><a class="btn big primary" href="#/${from}">◀ Zurück zum Bauen</a></div>` : ''}`,
  };
}

function viewBadges() {
  const n = store.badgeCount();
  return {
    title: 'Abzeichen',
    back: '#/',
    html: `<h1 class="pagetitle">Meine Abzeichen</h1>
      <p class="lead">Du hast <strong>${n} von ${BADGES.length}</strong> Abzeichen gesammelt.${n === 0 ? ' Dein erstes bekommst du beim Start-Check!' : ''}</p>
      <div class="medals">${BADGES.map(b => {
        const has = store.hasBadge(b.id);
        return `<div class="medalcard ${has ? 'got' : 'locked'}">${medal(b)}<h3>${b.name}</h3>
          <p>${has ? 'Geschafft am ' + fmtDate(store.badgeDate(b.id)) : b.how}</p></div>`;
      }).join('')}</div>`,
  };
}

function viewAdults() {
  return {
    title: 'Für Erwachsene',
    back: '#/',
    html: `<h1 class="pagetitle">Für Erwachsene</h1>
      <section class="box"><h2>So funktioniert Holzwurm</h2>
        <p>Holzwurm begleitet Kinder von etwa 6 bis 10 Jahren beim Bauen mit Holz, immer zusammen mit einem Erwachsenen. Jedes Projekt hat eine Materialliste, einen Start-Check und Schritte mit Bild. Die Texte sprechen das Kind an. Hinweise für Erwachsene sind unter „👤 Für Erwachsene“ eingeklappt.</p>
        <p>Werkzeuge in den Schritten lassen sich antippen. Dann öffnet sich eine Karte: Was ist das, wie geht es, worauf muss man achten.</p>
        <p>Die Materialliste lässt sich antippen und abhaken, zum Beispiel im Baumarkt. Bei Schritten mit Trockenzeit stellt ihr eine Uhr. Sie meldet sich nur, solange die App offen ist. In den Schritten bleibt der Bildschirm an, wenn das Gerät das unterstützt.</p>
        <p>Der Knopf 🔊 liest Texte mit der Stimme des Geräts vor. Ist nichts zu hören: Lautstärke und Stummschalter prüfen.</p>
      </section>
      <section class="box"><h2>🚦 Die Ampel</h2>
        <div class="legend">${Object.keys(AMPEL).map(ampelTag).join('')}</div>
        <p>Grün schafft das Kind allein. Gelb macht es selbst, ein Erwachsener hilft und schaut zu. Rot macht der Erwachsene, das Kind schaut zu oder hilft beim Messen.</p>
      </section>
      <section class="box warn"><h2>Sicherheit</h2>
        <ul>
          <li>Die Anleitungen ersetzen nicht das eigene Urteil. Was ein Kind schon kann, ist sehr verschieden. Im Zweifel einen Schritt lieber selbst übernehmen.</li>
          <li>Maße, Material und Werkzeug vor dem Bauen einmal selbst prüfen.</li>
          <li>Werkstücke immer einspannen. Beim Sägen und Bohren Schutzbrille tragen.</li>
          <li>Der Start-Check gilt einen Tag lang und kann jederzeit wiederholt werden.</li>
        </ul>
      </section>
      <section class="box warn"><h2>⚙️ Profi-Werkstatt</h2>
        <p>Die Profi-Werkstatt ist für geübte Kinder ab etwa 10 Jahren, die mit Elektrowerkzeug schon Erfahrung haben. Vor jedem Projekt kommt zum Start-Check ein Maschinen-Check dazu: Erwachsener direkt daneben, Schutzbrille und Gehörschutz, Werkstück eingespannt, keine Handschuhe an laufenden Maschinen.</p>
        <ul>
          <li><strong>Rot:</strong> Kappsäge, Kantenfräse und große Bohrer (Forstnerbohrer) bedient der Erwachsene. Das Kind misst an, markiert und schaut mit Abstand zu.</li>
          <li><strong>Gelb:</strong> Stichsäge, Bohrmaschine, Schwingschleifer und Akkubohrer bedient das Kind selbst, ein Erwachsener steht direkt daneben.</li>
          <li>Ob ein Kind so weit ist, entscheiden Sie. Die Anleitungen der Maschinenhersteller gehen vor, und viele Hersteller sehen ihre Geräte nicht für Kinder vor. Im Zweifel einen Schritt selbst übernehmen.</li>
          <li>Fast alle Platten sind für Multiplex 15 mm berechnet. Viele Baumärkte schneiden sie passend zu.</li>
        </ul>
      </section>
      <section class="box"><h2>Holz und Material</h2>
        <p>Unbehandeltes Nadelholz wie Fichte oder Kiefer ist weich und gut für Kinder. Viele Baumärkte schneiden Bretter zu und haben günstige Reststücke. Für Nistkasten und Insektenhotel kein lackiertes oder imprägniertes Holz verwenden.</p>
      </section>
      <section class="box"><h2>Auf das iPad holen</h2>
        <ol>
          <li>Die Seite in Safari öffnen.</li>
          <li>Auf das Teilen-Symbol tippen (Quadrat mit Pfeil nach oben).</li>
          <li>„Zum Home-Bildschirm“ wählen.</li>
        </ol>
        <p>Holzwurm läuft auch <strong>ohne Internet</strong>, zum Beispiel in der Garage oder im Keller. Dafür die App einmal mit Internet öffnen und kurz warten. Eine neue Version lädt sie still im Hintergrund und zeigt sie beim nächsten Öffnen.</p>
      </section>
      <section class="box"><h2>Fortschritt</h2>
        <p>Abgehakte Schritte und Abzeichen werden nur auf diesem Gerät im Browser gespeichert. Es gibt kein Konto, und nichts wird verschickt. Wer die Website-Daten im Browser löscht, löscht auch den Fortschritt.</p>
        <p>Deshalb ab und zu <strong>sichern</strong>: Das legt eine kleine Datei an, am besten in iCloud Drive oder einem anderen sicheren Ort. Auf einem anderen Gerät lässt sie sich wieder <strong>einspielen</strong>. Dabei kommt beides zusammen, vorhandene Haken und Abzeichen bleiben.</p>
        <div class="btnrow">
          <button class="btn primary" data-export>Fortschritt sichern</button>
          <label class="btn">Sicherung einspielen<input type="file" id="import" class="vh"></label>
        </div>
        <p class="ok" role="status" id="savemsg"></p>
        <button class="btn danger" data-reset>Fortschritt zurücksetzen</button>
      </section>
      <p class="version">Holzwurm · Version ${APP_VERSION}</p>`,
  };
}

function viewNotFound() {
  return {
    title: 'Holzwurm',
    back: '#/',
    html: `<section class="box"><h1>Hoppla!</h1><p>Diese Seite gibt es nicht.</p><a class="btn primary" href="#/">Zur Startseite</a></section>`,
  };
}

// ---------- Router ----------

function render(v) {
  head.innerHTML = `${v.back ? `<a class="hbtn" href="${v.back}" aria-label="Zurück">◀</a>` : '<span class="hbtn ghost"></span>'}
    <div class="htitle">${v.title}</div>
    <a class="hbtn home" href="#/" aria-label="Startseite">${art('hugo')}</a>`;
  app.innerHTML = v.html;
  document.title = v.title === 'Holzwurm' ? 'Holzwurm' : v.title + ' · Holzwurm';
}

function route() {
  stop();
  closeOverlay();
  says = [];
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = raw.split('?');
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  const params = new URLSearchParams(query);
  let v;
  switch (parts[0]) {
    case undefined: v = viewHome(); break;
    case 'projekte': v = viewProjects(); break;
    case 'profi': v = viewProfi(); break;
    case 'projekt':
      if (parts[2] === 'fertig') v = viewFinish(parts[1]);
      else if (parts[2]) v = viewStep(parts[1], parseInt(parts[2], 10));
      else v = viewProject(parts[1]);
      break;
    case 'werkzeuge': v = viewTools(); break;
    case 'werkzeug': v = viewTool(parts[1], params.get('von')); break;
    case 'abzeichen': v = viewBadges(); break;
    case 'erwachsene': v = viewAdults(); break;
    default: v = viewNotFound();
  }
  if (!v) return;
  render(v);
  keepAwake(!!currentStep());
  tick();
  window.scrollTo(0, 0);
}

/** Seite neu zeichnen, ohne nach oben zu springen. */
function refresh() {
  const y = window.scrollY;
  route();
  window.scrollTo(0, y);
}

function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

// ---------- Abzeichen-Fenster ----------

let afterOverlay = null;

function showBadges(ids, then) {
  closeOverlay();
  const list = ids.map(badgeById).filter(Boolean);
  if (!list.length) { then(); return; }
  showOverlay(`<p class="kicker">${list.length > 1 ? 'Neue Abzeichen!' : 'Neues Abzeichen!'}</p>
      <div class="pop-medals">${list.map(b => `<div class="medalcard got">${medal(b)}<h3>${b.name}</h3></div>`).join('')}</div>
      <button class="btn big primary" data-close>Juhu! ▶</button>`, then);
}

function showOverlay(html, then) {
  afterOverlay = then;
  const el = document.createElement('div');
  el.className = 'overlay';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = `<div class="pop">${html}</div>`;
  document.body.appendChild(el);
  el.querySelector('[data-close]').focus();
}

function closeOverlay(run = false) {
  const el = document.querySelector('.overlay');
  if (el) el.remove();
  const f = afterOverlay;
  afterOverlay = null;
  if (run && f) f();
}

document.body.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) closeOverlay(true);
});

// ---------- Trocknungs-Uhr ----------

// Kleine Leiste am unteren Rand, solange eine Uhr läuft und man woanders in der App ist
const pill = document.createElement('a');
pill.className = 'timerpill';
pill.hidden = true;
document.body.appendChild(pill);

function tick() {
  const now = Date.now();
  const list = store.timers();
  const cur = currentStep();
  const here = t => cur && cur.p.id === t.p.id && cur.n === t.n;

  const clock = app.querySelector('.clock');
  if (clock) clock.textContent = fmtLeft(+clock.dataset.end - now);

  const other = list.find(t => t.end > now && !here(t));
  pill.hidden = !other;
  if (other) {
    pill.href = stepHref(other.p, other.n - 1);
    pill.textContent = `⏱ ${fmtLeft(other.end - now)} · ${other.p.name}`;
  }

  const over = list.find(t => t.end <= now);
  // Ein offenes Abzeichen-Fenster geht vor, dann kommt die Uhr beim nächsten Takt dran
  if (!over || document.querySelector('.overlay')) return;
  store.stopTimer(over.p.id, over.s.id);
  const box = here(over) && document.getElementById('timer');
  if (box) box.innerHTML = timerBox(over.p, over.s);
  chime();
  showOverlay(`<p class="kicker">Die Zeit ist um!</p>
      <div class="hugo-pop">${art('hugo')}</div>
      <h2>${over.p.name}</h2>
      <p>${WAIT_DONE[over.s.wait ? over.s.wait.kind : 'leim']}</p>
      <button class="btn big primary" data-close>Weiter geht’s! ▶</button>`,
  () => { if (!here(over)) go(stepHref(over.p, over.n - 1)); });
}

setInterval(tick, 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tick(); });
// Nach dem Neuladen braucht der Ton wieder einen Fingertipp
document.body.addEventListener('click', () => { if (store.timers().length) unlockSound(); });

// ---------- Fortschritt sichern ----------

async function saveBackup() {
  const name = `holzwurm-fortschritt-${store.today()}.json`;
  const file = new File([store.exportData()], name, { type: 'application/json' });
  // Auf iPad und Handy das Teilen-Menü („In Dateien sichern“), am PC ein normaler Download
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return 'Die Sicherung wurde weitergegeben.';
    } catch (e) {
      if (e.name === 'AbortError') return '';
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return `Gesichert als „${name}“ im Ordner Downloads.`;
}

async function loadBackup(file) {
  const b = store.readBackup(await file.text());
  if (!b) return 'Das ist keine Holzwurm-Sicherung. Es wurde nichts geändert.';
  const what = `${b.steps} ${b.steps === 1 ? 'erledigter Schritt' : 'erledigte Schritte'} und ${b.medals} Abzeichen`;
  if (!confirm(`Sicherung${b.saved ? ' vom ' + fmtDate(b.saved) : ''} einspielen? Darin: ${what}. Was auf diesem Gerät schon da ist, bleibt erhalten.`)) return '';
  store.mergeBackup(b);
  return `Eingespielt: ${what}.`;
}

app.addEventListener('change', async e => {
  if (e.target.id !== 'import' || !e.target.files[0]) return;
  const file = e.target.files[0];
  let msg;
  try { msg = await loadBackup(file); } catch (err) { msg = 'Die Datei ließ sich nicht lesen. Es wurde nichts geändert.'; }
  e.target.value = '';
  const el = document.getElementById('savemsg');
  if (el) el.textContent = msg;
});

// ---------- Klicks in der Seite ----------

function currentStep() {
  const m = location.hash.match(/^#\/projekt\/([^/]+)\/(\d+)/);
  if (!m) return null;
  const p = projectById(m[1]);
  const n = parseInt(m[2], 10);
  return p && p.steps[n - 1] ? { p, n, s: p.steps[n - 1] } : null;
}

function afterStep({ p, n }, justDone) {
  const finished = store.isFinished(p.id);
  if (finished && (justDone || n === p.steps.length)) go(`#/projekt/${p.id}/fertig`);
  else if (n < p.steps.length) go(`#/projekt/${p.id}/${n + 1}`);
  else go(`#/projekt/${p.id}/${store.nextOpen(p.id) + 1}`);
}

app.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;

  if (b.dataset.say !== undefined) {
    speak(says[+b.dataset.say], b);
    return;
  }

  if (b.dataset.check !== undefined) {
    const id = location.hash.match(/^#\/projekt\/([^/?]+)/)[1];
    const i = +b.dataset.check;
    const marks = ui.checks[id];
    if (store.checkedToday(id)) return; // heute schon fertig, bleibt abgehakt
    marks[i] = !marks[i];
    b.classList.toggle('on', marks[i]);
    b.setAttribute('aria-pressed', marks[i]);
    const allOk = marks.every(Boolean);
    app.querySelector('.check [data-start]').disabled = !allOk;
    document.getElementById('checkhint').hidden = allOk;
    if (allOk) {
      const earned = store.setChecked(id);
      refresh(); // jetzt sind die Schritte in der Liste antippbar
      const start = app.querySelector('.check [data-start]');
      if (start) start.focus({ preventScroll: true });
      if (earned.length) showBadges(earned, () => {});
    }
    return;
  }

  if (b.dataset.mat !== undefined || b.hasAttribute('data-matreset')) {
    const p = projectById(location.hash.match(/^#\/projekt\/([^/?]+)/)[1]);
    const targets = materialTargets(p);
    if (b.dataset.mat === undefined) {
      store.setMaterial(p.id, materialLines(p), false);
    } else {
      const lines = targets[+b.dataset.mat];
      store.setMaterial(p.id, lines, !lines.every(l => store.hasMaterial(p.id, l)));
    }
    for (const el of app.querySelectorAll('[data-mat]')) {
      const on = targets[+el.dataset.mat].every(l => store.hasMaterial(p.id, l));
      el.classList.toggle('on', on);
      el.setAttribute('aria-pressed', on);
    }
    const c = materialCount(p);
    document.getElementById('matcount').textContent = c.text;
    app.querySelector('.matreset').hidden = !c.n;
    const hint = document.getElementById('mathint');
    if (hint) {
      hint.textContent = c.hint;
      hint.hidden = !c.left;
    }
    return;
  }

  if (b.hasAttribute('data-tocheck')) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('check').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    return;
  }

  if (b.hasAttribute('data-timer') || b.hasAttribute('data-timerstop')) {
    const cur = currentStep();
    if (!cur || !cur.s.wait) return;
    if (b.hasAttribute('data-timer')) {
      unlockSound();
      store.startTimer(cur.p.id, cur.s.id, cur.s.wait.min);
    } else {
      store.stopTimer(cur.p.id, cur.s.id);
    }
    document.getElementById('timer').innerHTML = timerBox(cur.p, cur.s);
    return;
  }

  if (b.hasAttribute('data-export')) {
    saveBackup().then(msg => {
      const el = document.getElementById('savemsg');
      if (el) el.textContent = msg;
    });
    return;
  }

  if (b.hasAttribute('data-start')) {
    const id = location.hash.match(/^#\/projekt\/([^/?]+)/)[1];
    const p = projectById(id);
    const i = store.isFinished(id) ? 0 : store.nextOpen(id);
    go(`#/projekt/${p.id}/${i + 1}`);
    return;
  }

  if (b.hasAttribute('data-done')) {
    const cur = currentStep();
    if (!cur) return;
    const earned = store.setDone(cur.p.id, cur.s.id, true);
    showBadges(earned, () => afterStep(cur, true));
    return;
  }

  if (b.hasAttribute('data-next')) {
    const cur = currentStep();
    if (cur) afterStep(cur, false);
    return;
  }

  if (b.hasAttribute('data-undo')) {
    const cur = currentStep();
    if (!cur) return;
    store.setDone(cur.p.id, cur.s.id, false);
    route();
    return;
  }

  if (b.hasAttribute('data-reset')) {
    if (confirm('Alle Haken und alle Abzeichen auf diesem Gerät löschen? Das lässt sich nicht rückgängig machen.')) {
      store.resetAll();
      for (const k of Object.keys(ui.checks)) delete ui.checks[k];
      go('#/');
    }
  }
});

window.addEventListener('hashchange', route);
route();

// Offline-Modus: nur online (https), damit beim Entwickeln nie eine alte Version stört
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
