// Português (pt-BR) → glosa de Libras → fila de sinais.
// Regras simples e explícitas; não é tradução completa. Libras tem gramática própria:
// aqui tiramos artigos, preposições e o verbo de ligação, passamos verbos para o infinitivo,
// pomos o NÃO depois do verbo e a palavra interrogativa no fim. Tudo que não está no
// dicionário (ou ainda não tem forma revisada) é soletrado em datilologia.

const strip = (s) => s.normalize('NFD').replace(/[\u0300-\u0326\u0328-\u036f]/g, '').normalize('NFC'); // tira acentos, mantém o ç (U+0327)
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');

// artigos, preposições, contrações e conjunções que Libras não sinaliza
const DROP = new Set(('o a os as um uma uns umas de do da dos das em no na nos nas num numa ao aos à às ' +
  'para pra pro pras pros por pelo pela pelos pelas e com que se').split(' '));
// verbo de ligação (ser/estar) costuma ser omitido em Libras
const COPULA = new Set('sou é e és somos são sao era eram foi estou está esta estamos estão estao estava estavam tá ta tô to'.split(' '));
const WH = new Set(['ONDE', 'QUAL', 'COMO', 'QUANDO', 'O-QUE', 'POR-QUE', 'QUEM']);

const LEMMA = {};
const conj = (inf, forms) => forms.split(' ').forEach((f) => { LEMMA[f] = inf; LEMMA[plain(f)] = inf; });
conj('ter', 'tenho tem temos têm tinha tive teve');
conj('ir', 'vou vai vamos vão fomos');
conj('querer', 'quero quer queremos querem queria quis');
conj('gostar', 'gosto gosta gostamos gostam gostei gostou gostaria');
conj('falar', 'falo fala falamos falam falei falou');
conj('poder', 'posso pode podemos podem pude');
conj('saber', 'sei sabe sabemos sabem soube');
conj('precisar', 'preciso precisa precisamos precisam precisei');
conj('ajudar', 'ajudo ajudamos ajudam ajudei ajudou');
conj('chamar', 'chamo chama chamamos chamam');
conj('morar', 'moro mora moramos moram morei');
conj('beber', 'bebo bebe bebemos bebem bebi');
conj('trabalhar', 'trabalha trabalhamos trabalham trabalhei');
conj('estudar', 'estudo estuda estudamos estudam estudei');
conj('entender', 'entendo entende entendemos entendem entendi entendeu');
conj('amar', 'amo ama amamos amam');
conj('comer', 'comemos comem comi comeu');
conj('sentir', 'sinto sente sentimos sentem senti sentiu');
const PRON = { meu: 'MEU', minha: 'MEU', meus: 'MEU', minhas: 'MEU', seu: 'SEU', sua: 'SEU', seus: 'SEU', suas: 'SEU', nosso: 'NOSSO', nossa: 'NOSSO', ele: 'ELE', ela: 'ELE', eles: 'ELES', elas: 'ELES', nós: 'NÓS', nos_: 'NÓS', quem: 'QUEM' };

/** Índice palavra → entrada do dicionário (sinais e números). */
export function buildIndex(dict, comunidade = []) {
  const idx = new Map();
  const add = (phrase, entry) => { idx.set(phrase, entry); idx.set(plain(phrase), entry); };
  for (const [gloss, e] of Object.entries(dict.sinais)) for (const p of e.palavras) add(p, { gloss, kind: 'sign', ...e });
  for (const [n, e] of Object.entries(dict.numeros)) for (const p of e.palavras) add(p, { gloss: n, kind: 'number', ...e });
  // sinais ensinados pela comunidade (já confirmados por alguém): entram onde o dicionário
  // ainda soletra; um sinal "conferido" pela comunidade passa na frente do dicionário.
  for (const c of comunidade) {
    if (!c || !c.palavra || !Array.isArray(c.passos) || !c.passos.length) continue;
    const cur = idx.get(c.palavra) || idx.get(plain(c.palavra));
    if (cur && cur.passos && !cur.pendente && c.nivel !== 'conferida') continue;
    add(c.palavra, { gloss: c.glosa, kind: 'sign', passos: c.passos, local: c.local || '', expressao: c.expressao || '', comunidade: c.nivel, palavras: [c.palavra] });
  }
  return idx;
}

function spellUnits(dict, text) {
  const units = [];
  const parts = text.split(/[\s-]+/).filter(Boolean);
  parts.forEach((w, wi) => {
    for (const ch of strip(w.toUpperCase())) {
      const e = dict.letras[ch];
      if (e) units.push({ label: ch, steps: e.passos });
    }
    if (wi < parts.length - 1) units.push({ label: ' ', steps: [{ shape: 'relax', ms: 240 }], pause: true });
  });
  return units;
}

/**
 * @returns {{ words: Array<{gloss:string, kind:'sign'|'number'|'spell', units:Array<{label:string, steps:object[]}>, expressao?:string, local?:string, nota?:string}>, question: boolean }}
 */
export function toGloss(text, dict, index = buildIndex(dict)) {
  const raw = String(text || '').toLowerCase().trim();
  const question = /\?\s*$/.test(raw);
  const toks = raw.replace(/[^a-zà-úç0-9\s-]/gi, ' ').split(/\s+/).filter(Boolean);

  // 1) junta expressões de várias palavras do dicionário (bom dia, por favor…), da mais longa para a mais curta
  const items = [];
  for (let i = 0; i < toks.length;) {
    let hit = null;
    for (let n = 3; n >= 1 && !hit; n--) {
      if (i + n > toks.length) continue;
      const ph = toks.slice(i, i + n).join(' ');
      const e = index.get(ph) || index.get(plain(ph));
      // palavras curtas como "que" e "um" só valem como sinal fora de uma frase (ou "que" numa pergunta)
      const filler = n === 1 && DROP.has(ph) && toks.length > 1 && !(question && e && e.gloss === 'O-QUE');
      if (e && !filler) hit = { e, n, src: ph };
    }
    if (hit) { items.push({ src: hit.src, entry: hit.e }); i += hit.n; }
    else { items.push({ src: toks[i] }); i += 1; }
  }

  // 2) tira o que Libras não sinaliza; verbos no infinitivo; pronomes possessivos
  const many = items.length > 1;
  let seq = [];
  for (const it of items) {
    const w = it.src;
    if (it.entry) { seq.push({ gloss: it.entry.gloss, entry: it.entry, src: w }); continue; }
    if (/^\d+$/.test(w)) { for (const d of w) seq.push({ gloss: d, entry: index.get(dict.numeros[d].palavras[0]), src: d }); continue; }
    if (many && (DROP.has(w) || COPULA.has(w))) continue;
    if (PRON[w]) { seq.push({ gloss: PRON[w], src: w }); continue; }
    const lemma = LEMMA[w] || LEMMA[plain(w)];
    if (lemma) {
      const e = index.get(lemma);
      seq.push(e ? { gloss: e.gloss, entry: e, src: lemma } : { gloss: lemma.toUpperCase(), src: lemma });
      continue;
    }
    seq.push({ gloss: strip(w.toUpperCase()), src: w });
  }

  // 3) NÃO vem depois do verbo/palavra que nega
  for (let i = 0; i < seq.length - 1; i++) {
    if (seq[i].gloss === 'NÃO' && seq.length > 1) { const [n] = seq.splice(i, 1); seq.splice(i + 1, 0, n); i++; }
  }
  // 4) pergunta: a palavra interrogativa vai para o fim
  const isQ = question || (seq.length > 1 && WH.has(seq[0].gloss));
  if (isQ && seq.length > 1) {
    const whs = seq.filter((s) => WH.has(s.gloss));
    if (whs.length) seq = seq.filter((s) => !WH.has(s.gloss)).concat(whs);
  }

  const words = seq.map((s) => {
    const e = s.entry;
    if (e && e.passos && !e.pendente) {
      return { gloss: e.gloss, kind: e.kind, units: [{ label: e.gloss, steps: e.passos }], expressao: e.expressao || '', local: e.local || '', nota: e.nota, comunidade: e.comunidade || null };
    }
    // sem forma revisada: soletra (a palavra original para nomes; o infinitivo para verbos)
    const spellFrom = e ? (e.kind === 'number' ? s.src : e.gloss) : s.src;
    return { gloss: e ? e.gloss : s.gloss, kind: 'spell', units: spellUnits(dict, spellFrom), expressao: (e && e.expressao) || '', palavra: e ? (e.palavras?.[0] || s.src) : s.src };
  }).filter((w) => w.units.length);

  return { words, question: isQ };
}

/** Glosa em texto: "EU GOSTAR NÃO". */
export const glossText = (g) => g.words.map((w) => w.gloss).join(' ');
