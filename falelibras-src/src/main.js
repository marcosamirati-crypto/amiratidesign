import dict from '../data/sinais.json';
import { createStage, TONES } from './stage.js';
import { toGloss, glossText, buildIndex } from './gloss.js';
import { createWebSpeechProvider } from './speech.js';

const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const STILL = q.has('still'); // para prints: sem animação, cena parada
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const safeGet = (k) => { try { return localStorage.getItem('falelibras:' + k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem('falelibras:' + k, v); } catch { /* modo privado */ } };

let index = buildIndex(dict);
// sinais ensinados e confirmados pela comunidade (/falelibras/comunidade); sem rede, segue o dicionário
const comunidadePronta = fetch('/api/falelibras/sugestoes?usaveis=1').then((r) => (r.ok ? r.json() : null)).then((j) => { if (j && j.ok) index = buildIndex(dict, j.sinais); }).catch(() => {});
const ui = {
  body: document.body, stage: $('stage'), heard: $('heard'), gloss: $('gloss'), note: $('note'), live: $('live'),
  mic: $('mic'), micLabel: $('micLabel'), kbd: $('kbd'), replay: $('replay'), form: $('typeForm'), input: $('typeInput'),
  toneBtn: $('toneBtn'), tonePop: $('tonePop'), sheet: $('sheet'), about: $('about'), mirror: $('mirror'), speed: $('speed'),
};

// ---------- tom de pele ----------
const toneFromUrl = TONES.findIndex((t) => t.id === q.get('tone'));
let toneIdx = toneFromUrl >= 0 ? toneFromUrl : Math.max(0, TONES.findIndex((t) => t.id === (safeGet('tone') || 'media-clara')));

const stage = createStage(ui.stage, { color: TONES[toneIdx].c, reducedMotion: reduced, still: STILL, glbUrl: q.get('glb') || null });
requestAnimationFrame(() => ui.stage.classList.add('ready'));
const setCanvasLabel = (t) => stage.canvas.setAttribute('aria-label', t);
setCanvasLabel('Duas mãos em repouso, esperando você falar.');

function setTone(i, save = true) {
  toneIdx = i; const t = TONES[i];
  stage.setColor(t.c);
  ui.toneBtn.style.setProperty('--tone', t.c);
  ui.toneBtn.setAttribute('aria-label', 'Tom de pele: ' + t.name);
  document.querySelector('link[rel=icon]').href = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23${t.c.slice(1)}'/%3E%3C/svg%3E`;
  [...ui.tonePop.children].forEach((el, j) => { el.setAttribute('aria-checked', String(j === i)); el.tabIndex = j === i ? 0 : -1; });
  if (save) safeSet('tone', t.id);
}
TONES.forEach((t, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'swatch'; b.setAttribute('role', 'radio');
  b.setAttribute('aria-label', t.name); b.style.setProperty('--tone', t.c); b.style.setProperty('--i', i);
  b.addEventListener('click', () => { setTone(i); toggleTones(false, true); });
  ui.tonePop.appendChild(b);
});
function toggleTones(open, focusBtn = false) {
  ui.tonePop.dataset.open = String(open);
  ui.toneBtn.setAttribute('aria-expanded', String(open));
  if (open) ui.tonePop.children[toneIdx].focus({ preventScroll: true });
  else if (focusBtn) ui.toneBtn.focus({ preventScroll: true });
}
ui.toneBtn.addEventListener('click', () => toggleTones(ui.tonePop.dataset.open !== 'true'));
ui.tonePop.addEventListener('keydown', (e) => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (d) { e.preventDefault(); const n = (toneIdx + d + TONES.length) % TONES.length; setTone(n); ui.tonePop.children[n].focus(); }
  if (e.key === 'Escape') toggleTones(false, true);
});
document.addEventListener('pointerdown', (e) => { if (ui.tonePop.dataset.open === 'true' && !e.target.closest('.tone')) toggleTones(false); });
setTone(toneIdx, toneFromUrl < 0);

// ---------- preferências: velocidade e espelho ----------
let speed = Number(safeGet('speed')) || 1;
if (![0.5, 1, 1.5].includes(speed)) speed = 1;
function setSpeed(v) {
  speed = v; safeSet('speed', String(v));
  for (const b of ui.speed.children) b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === v));
}
ui.speed.addEventListener('click', (e) => { const b = e.target.closest('[data-speed]'); if (b) setSpeed(Number(b.dataset.speed)); });
setSpeed(speed);
ui.mirror.checked = safeGet('mirror') === '1' || q.get('espelho') === '1';
stage.setMirror(ui.mirror.checked);
ui.mirror.addEventListener('change', () => { stage.setMirror(ui.mirror.checked); safeSet('mirror', ui.mirror.checked ? '1' : '0'); });

// ---------- legenda ----------
function setState(s) { ui.body.dataset.state = s; }
function renderGloss(words, wi = -1, li = -1) {
  const total = words.reduce((n, w) => n + w.gloss.length + 1, 0);
  ui.gloss.style.setProperty('--gloss-size', total > 34 ? '24px' : total > 22 ? '28px' : '34px');
  ui.gloss.replaceChildren(...words.map((w, i) => {
    const el = document.createElement('span');
    el.className = 'w' + (i === wi ? ' on' : i < wi ? ' done' : '');
    if (w.kind === 'spell' && i === wi) {
      // soletrando: cada letra acende na vez dela
      w.units.forEach((u, j) => {
        if (u.pause) { el.append(' '); return; }
        const l = document.createElement('span');
        l.className = 'l' + (j === li ? ' on' : j < li ? ' done' : '');
        l.textContent = u.label; el.append(l);
      });
    } else el.textContent = w.gloss;
    return el;
  }));
  // posicione a palavra atual à vista quando a frase for longa
  ui.gloss.querySelector('.w.on')?.scrollIntoView?.({ block: 'nearest' });
}
function noteFor(w) {
  if (!w) return '';
  if (w.kind === 'spell') return 'soletrando';
  const com = w.comunidade ? (w.comunidade === 'conferida' ? 'sinal conferido pela comunidade' : 'sinal sugerido pela comunidade') : '';
  return [w.local, w.expressao, com].filter(Boolean).join(' · ');
}
// o aprendiz é faminto: depois de soletrar, pede para alguém ensinar o sinal
function askToTeach(g) {
  const w = g.words.find((x) => x.kind === 'spell' && x.palavra);
  ui.note.replaceChildren();
  if (!w) return;
  const a = document.createElement('a');
  a.href = '/falelibras/comunidade?ensinar=' + encodeURIComponent(w.palavra);
  a.textContent = `Me ensina o sinal de ${w.gloss.replace(/-/g, ' ')}?`;
  ui.note.append(a);
}

let last = null; // última glosa, para "repetir"
let runId = 0;
async function show(text, { fromVoice = false } = {}) {
  await Promise.race([comunidadePronta, new Promise((r) => setTimeout(r, 1200))]); // espera os sinais da comunidade, sem travar
  const g = toGloss(text, dict, index);
  if (!g.words.length) { ui.micLabel.textContent = 'Não entendi. Tente outra frase.'; return; }
  const id = ++runId;
  last = { text: text.trim(), g };
  ui.body.classList.add('has-run');
  ui.heard.textContent = '“' + text.trim() + '”';
  ui.replay.hidden = true;
  ui.micLabel.textContent = fromVoice ? 'Mostrando em Libras' : 'Mostrando em Libras';
  ui.live.textContent = 'Em Libras: ' + glossText(g).replace(/-/g, ' ');
  setState('signing');
  renderGloss(g.words, 0, 0);
  const ok = await stage.play(g.words, {
    speed,
    onUnit(wi, li) {
      if (id !== runId) return;
      renderGloss(g.words, wi, li);
      const w = g.words[wi];
      ui.note.textContent = noteFor(w);
      if (!w) return;
      const u = w.units[li];
      setCanvasLabel(w.kind === 'spell' ? `Mão mostrando a letra ${u.label}, de ${w.gloss.replace(/-/g, ' ')}` : `Mão fazendo o sinal ${w.gloss.replace(/-/g, ' ')}`);
    },
  });
  if (!ok || id !== runId) return;
  setState('done');
  askToTeach(g);
  ui.replay.hidden = false;
  ui.micLabel.textContent = 'Toque e fale';
  setCanvasLabel('Duas mãos em repouso. Toque em repetir para ver de novo.');
}
ui.replay.addEventListener('click', () => last && show(last.text));
for (const b of document.querySelectorAll('[data-say]')) b.addEventListener('click', () => show(b.dataset.say));

// ---------- voz ----------
const speech = createWebSpeechProvider('pt-BR');
let listening = false;
function setListening(on) {
  listening = on;
  ui.mic.setAttribute('aria-pressed', String(on));
  ui.mic.setAttribute('aria-label', on ? 'Parar de ouvir' : 'Falar');
  if (on) {
    runId++; stage.pose('listen');
    setState('listening');
    ui.gloss.replaceChildren(); ui.note.textContent = ''; ui.heard.textContent = '';
    ui.micLabel.textContent = 'Ouvindo…';
    ui.replay.hidden = true;
    setCanvasLabel('Mãos atentas, ouvindo você.');
  }
}
const MSG = {
  unsupported: 'Este navegador não reconhece voz. Digite o que quer dizer.',
  'not-allowed': 'Sem acesso ao microfone. Libere nas configurações ou digite aqui.',
  network: 'Sem conexão para reconhecer a voz. Digite o que quer dizer.',
  other: 'Não consegui ouvir agora. Digite o que quer dizer.',
};
ui.mic.addEventListener('click', () => {
  if (listening) { speech.stop(); return; }
  if (!speech.supported) { openTyping(MSG.unsupported); return; }
  try { navigator.vibrate?.(8); } catch { /* sem vibração */ }
  let gotFinal = false; let err = null;
  setListening(true);
  speech.start({
    onInterim: (t) => { ui.heard.textContent = t; },
    onFinal: (t) => { gotFinal = true; setListening(false); show(t, { fromVoice: true }); },
    onError: (c) => { err = c; },
    onEnd: () => {
      if (gotFinal) return;
      setListening(false);
      if (err && err !== 'no-speech') { backToRest(); openTyping(MSG[err] || MSG.other); return; }
      backToRest();
      ui.micLabel.textContent = 'Não ouvi nada. Toque e fale de novo.';
    },
  });
});
function backToRest() {
  stage.pose('idle');
  setState(last ? 'done' : 'idle');
  if (last) { ui.heard.textContent = '“' + last.text + '”'; renderGloss(last.g.words, last.g.words.length); ui.replay.hidden = false; }
  setCanvasLabel('Duas mãos em repouso, esperando você falar.');
}

// ---------- digitar ----------
function openTyping(msg) {
  ui.form.hidden = false; ui.kbd.setAttribute('aria-expanded', 'true');
  if (msg) ui.micLabel.textContent = msg;
  ui.input.focus();
}
ui.kbd.addEventListener('click', () => {
  if (ui.form.hidden) openTyping();
  else { ui.form.hidden = true; ui.kbd.setAttribute('aria-expanded', 'false'); }
});
ui.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = ui.input.value.trim(); if (!v) { ui.input.focus(); return; }
  ui.input.value = ''; ui.input.blur();
  if (listening) speech.stop();
  show(v);
});

// ---------- sobre ----------
ui.about.addEventListener('click', () => { ui.sheet.showModal(); ui.about.setAttribute('aria-expanded', 'true'); });
function closeSheet() {
  if (!ui.sheet.open || ui.sheet.classList.contains('closing')) return;
  if (reduced) { ui.sheet.close(); return; }
  ui.sheet.classList.add('closing');
  ui.sheet.addEventListener('animationend', () => { ui.sheet.classList.remove('closing'); ui.sheet.close(); }, { once: true });
}
ui.sheet.querySelector('.close').addEventListener('click', closeSheet);
ui.sheet.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });
ui.sheet.addEventListener('click', (e) => { if (e.target === ui.sheet) closeSheet(); }); // toque fora fecha
ui.sheet.addEventListener('close', () => { ui.about.setAttribute('aria-expanded', 'false'); ui.about.focus({ preventScroll: true }); });

// ---------- início ----------
if (STILL) {
  // ?still&scene=idle|listen|sign&shape=A&tone=…  → quadro parado para prints
  const scene = q.get('scene') || 'idle';
  if (scene === 'sign') stage.hold({ shape: q.get('shape') || 'B', rx: +q.get('rx') || 0, ry: +q.get('ry') || 0, rz: +q.get('rz') || 0, move: q.get('move') || null });
  else { stage.pose(scene); stage.render(); }
  window.__ready = true;
} else {
  // a entrada com soquinho acontece só na primeira visita
  if (!safeGet('visto')) { stage.enter(); safeSet('visto', '1'); } else stage.pose('idle', true);
  const diga = q.get('diga');
  if (diga) setTimeout(() => show(diga.slice(0, 140)), reduced ? 100 : 900);
}
window.falelibras = { show, setTone, stage }; // ajuda nos testes
