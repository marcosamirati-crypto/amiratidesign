// Movimentos dos sinais: funções de t∈[0,1] que devolvem um deslocamento
// { x, y, z } (unidades da cena) e { rx, ry, rz } (radianos), somado à pose do punho.
const ease = (t) => 1 - Math.pow(1 - t, 3);
export const MOVES = {
  shake: (t) => ({ rz: 0.16 * Math.sin(t * Math.PI * 5) * (1 - t) }),
  wave: (t) => ({ rz: 0.32 * Math.sin(t * Math.PI * 4) * Math.min(1, t * 6) }),
  j: (t) => ({ rz: -0.9 * ease(t), y: -0.35 * Math.sin(t * Math.PI) }),
  z: (t) => {
    const k = Math.min(2.999, t * 3); const s = Math.floor(k); const u = ease(k - s);
    const pts = [[-0.3, 0.3], [0.3, 0.3], [-0.3, -0.3], [0.3, -0.3]]; const a = pts[s], b = pts[s + 1];
    return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u };
  },
  side: () => ({ rz: 1.45 }),
  sideShake: (t) => ({ rz: 1.45 + 0.12 * Math.sin(t * Math.PI * 4) }),
  down: () => ({ rx: 1.2 }),
  hop: (t) => ({ y: 0.16 * Math.sin(t * Math.PI) }),
  cedilha: (t) => ({ y: -0.3 * ease(t), rz: 0.12 * Math.sin(t * Math.PI * 4) }),
  // sinais
  nod: (t) => ({ rx: 0.42 * Math.max(0, Math.sin(t * Math.PI * 4)) * (1 - t * 0.4) }), // SIM: o punho "acena"
  wag: (t) => ({ rz: 0.3 * Math.sin(t * Math.PI * 4) * Math.min(1, t * 5) }), // NÃO: indicador balança
  point: (t) => ({ z: 0.25 * Math.sin(Math.min(1, t * 1.6) * Math.PI) }), // aponta com um toque
  thanks: (t) => { const u = ease(Math.min(1, t * 1.25)); return { y: 0.7 - 0.95 * u, z: 0.9 * u, rx: 0.55 * u }; }, // OBRIGADO: da testa para frente
  // movimentos genéricos (usados pelos sinais ensinados pela comunidade)
  circle: (t) => ({ x: 0.32 * Math.sin(t * Math.PI * 2), y: 0.32 * (Math.cos(t * Math.PI * 2) - 1) }),
  up: (t) => ({ y: -0.35 + 0.8 * ease(t) }),
  downward: (t) => ({ y: 0.45 - 0.8 * ease(t) }),
  forward: (t) => ({ z: 0.9 * ease(t), rx: 0.25 * ease(t) }),
  back: (t) => ({ z: 0.8 * (1 - ease(t)), rx: 0.25 * (1 - ease(t)) }),
  tap: (t) => ({ z: 0.22 * Math.abs(Math.sin(t * Math.PI * 2)) }),
  twist: (t) => ({ ry: 1.1 * Math.sin(t * Math.PI) }),
  sideways: (t) => ({ x: -0.45 + 0.9 * ease(t) }),
};
export const MOVE_NAMES = Object.keys(MOVES);
