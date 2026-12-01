import dict from '../data/sinais.json';
import { createStage, TONES } from './stage.js';

const $ = (id) => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const safeGet = (k) => { try { return localStorage.getItem('falelibras:' + k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem('falelibras:' + k, v); } catch { /* modo privado */ } };

const tone = TONES.find((t) => t.id === safeGet('tone')) || TONES[2];
const stage = createStage($('stage'), { color: tone.c, reducedMotion: reduced });
stage.pose('idle', true);
requestAnimationFrame(() => $('stage').classList.add('ready'));

const KIND = { letras: 'letra', numeros: 'número', sinais: 'sinal' };
const items = [];
for (const tab of ['letras', 'numeros', 'sinais']) {
  for (const [id, e] of Object.entries(dict[tab])) items.push({ tab, id, e, key: tab + ':' + id });
}
let review = {};
try { review = JSON.parse(safeGet('revisao') || '{}'); } catch { review = {}; }
const save = () => safeSet('revisao', JSON.stringify(review));

let tab = 'letras', cur = 0, loopId = 0;
const inTab = () => items.filter((it) => it.tab === tab);

function renderGrid() {
  const list = inTab();
  $('grid').className = 'grid' + (tab === 'sinais' ? ' words' : '');
  $('grid').replaceChildren(...list.map((it) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'cell' + (it.e.pendente ? ' pend' : '');
    b.textContent = it.id;
    const r = review[it.key]; if (r && r.avaliacao) b.dataset.v = r.avaliacao === 'correto' ? 'ok' : 'fix';
    b.setAttribute('aria-current', String(items.indexOf(it) === cur));
    b.setAttribute('aria-label', `${it.id}${it.e.pendente ? ', sem forma ainda' : ''}${r && r.avaliacao ? ', marcado ' + r.avaliacao : ''}`);
    b.addEventListener('click', () => select(items.indexOf(it)));
    return b;
  }));
  const done = list.filter((it) => review[it.key]?.avaliacao).length;
  $('progress').textContent = `${done} de ${list.length} revisados`;
}

function select(i) {
  cur = (i + items.length) % items.length;
  const it = items[cur];
  if (it.tab !== tab) setTab(it.tab, false);
  $('label').textContent = it.id;
  $('meta').textContent = KIND[it.tab] + (it.e.palavras ? ' · ' + it.e.palavras.slice(0, 3).join(', ') : '');
  $('desc').textContent = it.e.pendente ? 'Ainda sem forma: hoje é soletrado. Descreva como se faz.' : [it.e.local, it.e.expressao, it.e.nota].filter(Boolean).join(' · ');
  const r = review[it.key] || {};
  $('ok').setAttribute('aria-pressed', String(r.avaliacao === 'correto'));
  $('fix').setAttribute('aria-pressed', String(r.avaliacao === 'ajustar'));
  $('comment').value = r.comentario || '';
  renderGrid();
  stage.canvas.setAttribute('aria-label', it.e.pendente ? `${it.id}: ainda sem forma, mãos em repouso` : `Mão mostrando ${KIND[it.tab]} ${it.id} em loop`);
  loop(it);
}

async function loop(it) {
  const id = ++loopId;
  if (!it.e.passos || it.e.pendente) { stage.pose('idle'); return; }
  const words = [{ gloss: it.id, kind: it.tab === 'letras' ? 'spell' : 'sign', units: [{ label: it.id, steps: it.e.passos }] }];
  while (id === loopId) {
    const ok = await stage.play(words, { settle: false });
    if (!ok || id !== loopId) return;
    await new Promise((r) => setTimeout(r, 500));
  }
}

function setTab(t, pick = true) {
  tab = t;
  for (const b of $('tabs').children) b.setAttribute('aria-selected', String(b.dataset.tab === t));
  if (pick) select(items.findIndex((it) => it.tab === t)); else renderGrid();
}
$('tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });

function mark(v) {
  const it = items[cur];
  const r = review[it.key] || {};
  r.avaliacao = r.avaliacao === v ? undefined : v;
  r.comentario = $('comment').value.trim() || undefined;
  review[it.key] = r; save(); select(cur);
  if (v === 'ajustar' && r.avaliacao) $('comment').focus();
}
$('ok').addEventListener('click', () => { mark('correto'); if (review[items[cur].key]?.avaliacao) setTimeout(() => select(cur + 1), reduced ? 0 : 260); });
$('fix').addEventListener('click', () => mark('ajustar'));
$('comment').addEventListener('input', () => {
  const it = items[cur]; const r = review[it.key] || {};
  r.comentario = $('comment').value.trim() || undefined; review[it.key] = r; save();
});
$('prev').addEventListener('click', () => select(cur - 1));
$('next').addEventListener('click', () => select(cur + 1));
document.addEventListener('keydown', (e) => {
  if (e.target.closest('textarea,input')) return;
  if (e.key === 'ArrowRight') select(cur + 1);
  if (e.key === 'ArrowLeft') select(cur - 1);
});

$('export').addEventListener('click', () => {
  const out = {
    exportado_em: new Date().toISOString(),
    versao_dicionario: dict.versao,
    itens: items.map((it) => ({ tipo: KIND[it.tab], id: it.id, ...(review[it.key] || {}) })).filter((x) => x.avaliacao || x.comentario),
  };
  const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'falelibras-revisao.json' });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

select(0);
