import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { toGloss, glossText } from '../src/gloss.js';

const dict = JSON.parse(readFileSync(new URL('../data/sinais.json', import.meta.url)));
const g = (t) => glossText(toGloss(t, dict));

// 20 frases: entrada em português → glosa esperada
const CASOS = [
  ['oi', 'OI'],
  ['Tchau!', 'TCHAU'],
  ['Oi, tudo bem?', 'OI TUDO-BEM'],
  ['Bom dia', 'BOM-DIA'],
  ['Muito obrigado', 'MUITO OBRIGADO'],
  ['Eu gosto de você', 'EU GOSTAR VOCÊ'],
  ['Eu não gosto de café', 'EU GOSTAR NÃO CAFE'],
  ['Eu estou bem', 'EU BEM'],
  ['Onde você mora?', 'VOCÊ MORAR ONDE'],
  ['Qual é o seu nome?', 'SEU NOME QUAL'],
  ['Meu nome é Marcos', 'MEU NOME MARCOS'],
  ['Eu sou surdo', 'EU SURDO'],
  ['Você fala Libras?', 'VOCÊ FALAR LIBRAS'],
  ['A casa da minha mãe', 'CASA MEU MÃE'],
  ['Eu preciso de ajuda', 'EU PRECISAR AJUDAR'],
  ['Desculpa, não entendi', 'DESCULPA ENTENDER NÃO'],
  ['Eu tenho 2 amigos', 'EU TER 2 AMIGO'],
  ['Por favor, água', 'POR-FAVOR ÁGUA'],
  ['Boa noite, até amanhã', 'BOA-NOITE ATE AMANHÃ'],
  ['Eu acho que sim', 'EU ACHO SIM'],
];
for (const [pt, libras] of CASOS) test(`"${pt}" → ${libras}`, () => assert.equal(g(pt), libras));

test('palavra fora do dicionário é soletrada letra a letra', () => {
  const w = toGloss('Marcos', dict).words[0];
  assert.equal(w.kind, 'spell');
  assert.deepEqual(w.units.map((u) => u.label), ['M', 'A', 'R', 'C', 'O', 'S']);
});
test('ç é soletrado como Ç', () => {
  assert.deepEqual(toGloss('aço', dict).words[0].units.map((u) => u.label), ['A', 'Ç', 'O']);
});
test('sinal pendente é soletrado, mas a glosa continua a do dicionário', () => {
  const w = toGloss('bom dia', dict).words[0];
  assert.equal(w.gloss, 'BOM-DIA');
  assert.equal(w.kind, 'spell');
  assert.equal(w.units.map((u) => u.label).join(''), 'BOM DIA');
});
test('sinal com forma vira uma unidade só', () => {
  const w = toGloss('tchau', dict).words[0];
  assert.equal(w.kind, 'sign');
  assert.equal(w.units.length, 1);
});
test('texto vazio não gera sinais', () => assert.equal(toGloss('  ?! ', dict).words.length, 0));
test('todos os passos usam configurações e movimentos que existem', async () => {
  const SHAPES = Object.keys((await import('../src/hand.js')).SHAPES);
  const { MOVE_NAMES } = await import('../src/moves.js');
  const all = [...Object.values(dict.letras), ...Object.values(dict.numeros), ...Object.values(dict.sinais)];
  for (const e of all) for (const p of e.passos || []) {
    assert.ok(SHAPES.includes(p.shape), 'shape ' + p.shape);
    if (p.move) assert.ok(MOVE_NAMES.includes(p.move), 'move ' + p.move);
  }
});
