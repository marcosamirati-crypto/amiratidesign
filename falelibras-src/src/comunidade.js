import dict from '../data/sinais.json';
import { createStage, TONES } from './stage.js';

const $ = (id) => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const safeGet = (k) => { try { return localStorage.getItem('falelibras:' + k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem('falelibras:' + k, v); } catch { /* modo privado */ } };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const tone = (TONES.find((t) => t.id === safeGet('tone')) || TONES[2]).c;

const NIVEL = { nova: 'nova', sugerida: 'sugerida', conferida: 'conferida pela comunidade', contestada: 'contestada' };
const PERFIL = { surda: 'que se declarou surda ou surdo', interprete: 'intérprete', estudante: 'estudante de Libras', ouvinte: 'ouvinte', outro: '' };
const VEREDITO = { concordo: 'O aprendiz concorda', duvida: 'O aprendiz tem dúvidas', discordo: 'O aprendiz discorda' };
const CAMPOS = [['maos', 'Mãos'], ['configuracao', 'Configuração'], ['local', 'Local'], ['movimento', 'Movimento'], ['orientacao', 'Palma'], ['expressao', 'Expressão'], ['analogia', 'De onde vem'], ['variacao', 'Variação'], ['observacoes', 'Observações']];
const ERR = {
  unavailable: 'O aprendiz está fora do ar agora. Tente mais tarde.',
  rate_limited: 'Muitas mensagens seguidas. Espere uns minutos e continue.',
  upstream: 'Não consegui pensar agora. Envie de novo.',
  store: 'Não consegui falar com o banco de sinais. Tente de novo.',
  bad_request: 'Algo veio incompleto. Confira e envie de novo.',
};

async function api(path, body) {
  try {
    const r = await fetch('/api/falelibras/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
    const j = await r.json().catch(() => ({}));
    return r.ok ? j : { ok: false, code: j.code || (r.status === 503 ? 'unavailable' : 'upstream'), motivo: j.motivo };
  } catch { return { ok: false, code: 'upstream' }; }
}

// ---------- identidade do aparelho (sem login) ----------
function votante() {
  let v = safeGet('votante');
  if (!v) { v = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^a-z0-9-]/gi, ''); safeSet('votante', v); }
  return v;
}
let meus = {}; try { meus = JSON.parse(safeGet('votos') || '{}'); } catch { meus = {}; }
function perguntarPerfil() {
  const p = safeGet('perfil');
  if (p) return Promise.resolve(p);
  return new Promise((res) => {
    const d = $('who');
    d.returnValue = '';
    d.addEventListener('close', () => { const v = d.returnValue; if (v) safeSet('perfil', v); res(v || null); }, { once: true });
    d.showModal();
  });
}

// ---------- palco (só nasce quando alguém quer ver) ----------
let stage = null, loopId = 0;
async function mostrar(s, stageObj, cap) {
  const id = ++loopId;
  const words = [{ gloss: s.glosa, kind: 'sign', units: [{ label: s.glosa, steps: s.passos }] }];
  if (cap) cap.replaceChildren(document.createTextNode(s.glosa.replace(/-/g, ' ')), el('small', null, [s.ficha?.local, s.ficha?.expressao].filter(Boolean).join(' · ') || 'aproximação nas mãos 3D'));
  for (let n = 0; n < 3 && id === loopId; n++) {
    const ok = await stageObj.play(words, { settle: n === 2 });
    if (!ok) return;
    await new Promise((r) => setTimeout(r, 500));
  }
}
function ver(s) {
  const wrap = $('stageWrap');
  if (!stage) { wrap.classList.add('on'); stage = createStage($('stage'), { color: tone, reducedMotion: reduced }); stage.pose('idle', true); requestAnimationFrame(() => $('stage').classList.add('ready')); }
  stage.canvas.setAttribute('aria-label', `Mão mostrando o sinal sugerido para ${s.palavra}`);
  wrap.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  mostrar(s, stage, $('stageCap'));
}

// ---------- lista ----------
let todas = [];
function render(filtro = '') {
  const f = filtro.trim().toLowerCase();
  const lista = f ? todas.filter((s) => s.palavra.includes(f) || s.glosa.toLowerCase().includes(f)) : todas;
  const ol = $('list');
  if (!lista.length) {
    const li = el('li', 'empty-list', f ? `Ninguém ensinou “${f}” ainda.` : 'Ninguém ensinou um sinal ainda. Seja a primeira pessoa.');
    const b = el('button', 'pill', f ? `Ensinar “${f}”` : 'Ensinar um sinal'); b.type = 'button';
    b.addEventListener('click', () => ensinar(f || ''));
    li.append(el('br'), b); ol.replaceChildren(li); return;
  }
  ol.replaceChildren(...lista.map(item));
}
function item(s) {
  const li = el('li', 'item'); li.id = 's-' + s.id;
  const head = el('div', 'item-head');
  const h = el('h3', null, s.glosa.replace(/-/g, ' ')); h.append(el('span', null, s.palavra));
  head.append(h, el('span', 'badge ' + s.nivel, NIVEL[s.nivel]));
  const quem = [s.autor ? 'Ensinado por ' + s.autor : 'Ensinado por alguém', PERFIL[s.perfil]].filter(Boolean).join(', ');
  li.append(head, el('p', 'by', quem));
  const dl = el('dl', 'ficha');
  for (const [k, label] of CAMPOS) if (s.ficha?.[k]) dl.append(el('dt', null, label), el('dd', null, s.ficha[k]));
  li.append(dl);
  if (s.parecer) {
    const p = el('div', 'parecer');
    p.append(el('strong', null, VEREDITO[s.parecer.veredito] || 'Parecer do aprendiz'), document.createTextNode(s.parecer.texto || ''));
    if (s.parecer.duvidas?.length) { const ul = el('ul'); s.parecer.duvidas.forEach((d) => ul.append(el('li', null, d))); p.append(ul); }
    li.append(p);
  }
  const act = el('div', 'actions');
  if (s.passos?.length) { const b = el('button', 'see', 'Ver nas mãos'); b.type = 'button'; b.addEventListener('click', () => ver(s)); act.append(b); }
  const mk = (valor, label, n) => {
    const b = el('button', null, `${label} ${n}`); b.type = 'button';
    b.setAttribute('aria-pressed', String(meus[s.id] === valor));
    b.setAttribute('aria-label', `${label}, ${n} ${n === 1 ? 'voto' : 'votos'}`);
    b.addEventListener('click', () => votar(s, meus[s.id] === valor ? 0 : valor));
    return b;
  };
  act.append(mk(1, 'Concordo', s.concordo), mk(-1, 'Discordo', s.discordo));
  li.append(act);
  return li;
}
async function votar(s, valor) {
  const perfil = await perguntarPerfil();
  if (!perfil) return;
  const antes = meus[s.id] || 0;
  // otimista: a tela responde na hora, o servidor confirma depois
  if (antes === 1) s.concordo--; if (antes === -1) s.discordo--;
  if (valor === 1) s.concordo++; if (valor === -1) s.discordo++;
  meus[s.id] = valor; safeSet('votos', JSON.stringify(meus));
  document.getElementById('s-' + s.id).replaceWith(item(s));
  const r = await api('votos', { id: s.id, votante: votante(), valor, perfil });
  if (!r.ok) { $('status').textContent = ERR[r.code] || ERR.upstream; meus[s.id] = antes; safeSet('votos', JSON.stringify(meus)); }
  carregar(true);
}
async function carregar(quieto = false) {
  if (!quieto) $('status').textContent = 'Carregando…';
  const r = await api('sugestoes');
  if (!r.ok) { $('status').textContent = r.code === 'unavailable' ? 'A comunidade ainda não está ligada neste site.' : ERR[r.code] || ERR.upstream; return; }
  $('status').textContent = r.modo === 'memoria' ? 'Modo de teste: as sugestões somem quando o servidor reinicia.' : '';
  todas = r.sugestoes;
  render($('search').value);
}
$('search').addEventListener('input', () => render($('search').value));

// palavras que ainda soletro: a fome do aprendiz
const famintas = [...Object.entries(dict.sinais), ...Object.entries(dict.numeros)].filter(([, e]) => e.pendente).map(([, e]) => e.palavras[0]);
$('hungry').replaceChildren(...famintas.map((p) => { const b = el('button', null, p); b.type = 'button'; b.addEventListener('click', () => ensinar(p)); return b; }));

// ---------- ensinar: entrevista com o aprendiz ----------
const T = { palavra: '', conversa: [], pronto: false, publicado: false, ocupado: false };
let pstage = null;
function msg(de, texto) {
  const li = el('li', 'msg ' + de, texto);
  $('msgs').append(li);
  li.scrollIntoView({ block: 'end', behavior: reduced ? 'auto' : 'smooth' });
  return li;
}
function digitando(on) {
  T.ocupado = on;
  $('replyForm').querySelector('button').disabled = on;
  document.querySelector('.msg.typing')?.remove();
  if (on) { const li = el('li', 'msg agente typing'); li.setAttribute('aria-label', 'O aprendiz está escrevendo'); li.append(el('span'), el('span'), el('span')); $('msgs').append(li); li.scrollIntoView({ block: 'end' }); }
}
function ensinar(palavra = '') {
  const d = $('teach');
  if (!d.open) d.showModal();
  Object.assign(T, { palavra: '', conversa: [], pronto: false, publicado: false });
  $('msgs').replaceChildren(); $('preview').hidden = true; $('chat').hidden = true; $('wordForm').hidden = false;
  $('publish').textContent = 'Publicar sugestão'; $('publish').disabled = false;
  $('word').value = palavra;
  if (palavra) comecar(palavra); else $('word').focus();
}
async function comecar(palavra) {
  T.palavra = palavra.trim().toLowerCase();
  $('wordForm').hidden = true; $('chat').hidden = false;
  $('teachTitle').textContent = `Me ensina “${T.palavra}”`;
  await rodada();
  $('reply').focus();
}
async function rodada() {
  digitando(true);
  const r = await api('agente', { palavra: T.palavra, conversa: T.conversa });
  digitando(false);
  if (!r.ok) { msg('note', ERR[r.code] || ERR.upstream); return; }
  T.conversa.push({ de: 'agente', texto: r.fala });
  msg('agente', r.fala);
  T.pronto = !!r.completo && r.passos?.length > 0;
  if (r.desistir) { msg('note', 'Tudo bem. Quando alguém souber o sinal, ele entra aqui.'); return; }
  if (T.pronto) previa(r); else $('preview').hidden = true;
}
function previa(r) {
  $('preview').hidden = false;
  const dl = $('pficha'); dl.replaceChildren();
  for (const [k, label] of CAMPOS) if (r.ficha?.[k]) dl.append(el('dt', null, label), el('dd', null, r.ficha[k]));
  if (!pstage) { pstage = createStage($('pstage'), { color: tone, reducedMotion: reduced }); pstage.pose('idle', true); requestAnimationFrame(() => $('pstage').classList.add('ready')); }
  pstage.canvas.setAttribute('aria-label', 'Prévia aproximada do sinal nas mãos 3D');
  mostrar({ glosa: r.glosa, passos: r.passos, ficha: r.ficha }, pstage, null);
  $('preview').scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
}
$('wordForm').addEventListener('submit', (e) => { e.preventDefault(); const v = $('word').value.trim(); if (v) comecar(v); else $('word').focus(); });
$('replyForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const v = $('reply').value.trim();
  if (!v || T.ocupado || T.publicado) return;
  $('reply').value = ''; autoGrow();
  T.conversa.push({ de: 'pessoa', texto: v }); msg('pessoa', v);
  await rodada();
});
const autoGrow = () => { const t = $('reply'); t.style.height = 'auto'; t.style.height = Math.min(140, t.scrollHeight) + 'px'; };
$('reply').addEventListener('input', autoGrow);
$('reply').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('replyForm').requestSubmit(); } });
$('publish').addEventListener('click', async () => {
  if (T.publicado) { fecharEnsinar(); return; }
  const perfil = await perguntarPerfil();
  if (!perfil) return;
  $('publish').disabled = true; $('publish').textContent = 'Publicando…';
  digitando(true);
  const r = await api('sugestoes', { palavra: T.palavra, conversa: T.conversa, perfil, autor: $('autor').value.trim() });
  digitando(false);
  $('publish').disabled = false;
  if (!r.ok) {
    $('publish').textContent = 'Publicar sugestão';
    msg('note', r.code === 'not_publishable' ? (r.motivo || 'Isso não parece um sinal que eu possa publicar.') : ERR[r.code] || ERR.upstream);
    return;
  }
  T.publicado = true;
  msg('agente', `${VEREDITO[r.parecer.veredito]}. ${r.parecer.texto}`);
  msg('note', 'Publicado. Agora a comunidade confere.');
  $('publish').textContent = 'Ver na lista';
  carregar(true);
});
function fecharEnsinar() {
  const d = $('teach');
  if (!d.open) return;
  if (reduced) { d.close(); return; }
  d.classList.add('closing');
  d.addEventListener('animationend', () => { d.classList.remove('closing'); d.close(); }, { once: true });
}
$('teach').querySelector('.close').addEventListener('click', fecharEnsinar);
$('teach').addEventListener('cancel', (e) => { e.preventDefault(); fecharEnsinar(); });
$('teach').addEventListener('close', () => { loopId++; if (T.publicado) { const it = document.getElementById('s-' + todas.find((s) => s.palavra === T.palavra)?.id); it?.scrollIntoView({ block: 'center' }); } });
$('teachTop').addEventListener('click', () => ensinar(''));

// ---------- início ----------
carregar();
const q = new URLSearchParams(location.search);
if (q.get('ensinar')) ensinar(q.get('ensinar').slice(0, 40));
