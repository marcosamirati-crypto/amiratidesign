import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nivel, usavel } from '../../src/lib/falelibras/nivel.ts';

const z = { concordo: 0, discordo: 0, concordo_surdas: 0, discordo_surdas: 0, concordo_interpretes: 0, discordo_interpretes: 0 };
test('sem votos é nova e não entra no tradutor', () => { assert.equal(nivel(z, 'concordo'), 'nova'); assert.equal(usavel('nova'), false); });
test('um voto de concordo vira sugerida', () => assert.equal(nivel({ ...z, concordo: 1 }), 'sugerida'));
test('conferida pede pontos e ao menos uma pessoa surda ou intérprete', () => {
  assert.equal(nivel({ ...z, concordo: 6 }), 'sugerida');
  assert.equal(nivel({ ...z, concordo: 2, concordo_surdas: 2 }), 'conferida');
});
test('discordância de pessoas surdas derruba', () => assert.equal(nivel({ ...z, concordo: 2, discordo: 1, discordo_surdas: 1 }), 'contestada'));
