import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const D = THREE.MathUtils.degToRad;

// Configurações de mão em graus.
// i/m/r/p = [mcp, pip, dip] de indicador, médio, anelar e mínimo.
// t = polegar { abd (abre para o lado), opp (oposição, cruza a palma), mcp, ip }. s = abertura entre os dedos.
// Todas são aproximações e precisam de revisão (ver /falelibras/revisao).
const CURL = [92, 100, 60];
const CURL2 = [96, 100, 60];
const CURL3 = [98, 100, 60];
const T_IN = { abd: 18, opp: 62, mcp: 38, ip: 20 };
export const SHAPES = {
  '5': { i: [0, 0, 0], m: [0, 0, 0], r: [0, 0, 0], p: [0, 0, 0], t: { abd: 34, opp: 8, mcp: 0, ip: 0 }, s: 7 },
  relax: { i: [14, 18, 10], m: [18, 22, 12], r: [22, 26, 14], p: [26, 30, 16], t: { abd: 30, opp: 18, mcp: 10, ip: 10 }, s: 4 },
  open: { i: [4, 6, 4], m: [6, 8, 4], r: [8, 10, 6], p: [10, 12, 6], t: { abd: 30, opp: 14, mcp: 6, ip: 6 }, s: 5 },
  A: { i: CURL, m: [95, 100, 60], r: CURL2, p: CURL3, t: { abd: 6, opp: 0, mcp: 0, ip: 0 }, s: 0 },
  S: { i: CURL, m: [95, 100, 60], r: CURL2, p: CURL3, t: { abd: 18, opp: 62, mcp: 38, ip: 20 }, s: 0 },
  B: { i: [0, 0, 0], m: [0, 0, 0], r: [0, 0, 0], p: [0, 0, 0], t: { abd: 14, opp: 78, mcp: 48, ip: 30 }, s: 0 },
  C: { i: [34, 46, 30], m: [34, 46, 30], r: [34, 46, 30], p: [34, 46, 30], t: { abd: 52, opp: 36, mcp: 14, ip: 12 }, s: 0 },
  D: { i: [0, 0, 0], m: [70, 70, 40], r: [72, 70, 40], p: [74, 70, 40], t: { abd: 30, opp: 62, mcp: 30, ip: 20 }, s: 0 },
  E: { i: [80, 96, 70], m: [80, 96, 70], r: [80, 96, 70], p: [80, 96, 70], t: { abd: 12, opp: 74, mcp: 52, ip: 40 }, s: 0 },
  F: { i: [56, 64, 40], m: [0, 0, 0], r: [0, 0, 0], p: [0, 0, 0], t: { abd: 34, opp: 58, mcp: 24, ip: 18 }, s: 8 },
  I: { i: CURL, m: [95, 100, 60], r: CURL2, p: [0, 0, 0], t: T_IN, s: 4 },
  L: { i: [0, 0, 0], m: CURL, r: CURL2, p: CURL3, t: { abd: 88, opp: 0, mcp: 0, ip: 0 }, s: 0 },
  M: { i: [70, 70, 40], m: [70, 70, 40], r: [70, 70, 40], p: CURL2, t: { abd: 10, opp: 70, mcp: 40, ip: 30 }, s: 0 },
  N: { i: [70, 70, 40], m: [70, 70, 40], r: CURL2, p: CURL3, t: { abd: 10, opp: 70, mcp: 40, ip: 30 }, s: 0 },
  O: { i: [34, 56, 34], m: [36, 56, 34], r: [38, 56, 34], p: [40, 56, 34], t: { abd: 40, opp: 52, mcp: 12, ip: 14 }, s: 0 },
  R: { i: [0, 0, 0], m: [0, 0, 0], r: CURL2, p: CURL3, t: T_IN, s: -6 },
  T: { i: [60, 70, 40], m: [0, 0, 0], r: [0, 0, 0], p: [0, 0, 0], t: { abd: 20, opp: 50, mcp: 20, ip: 10 }, s: 6 },
  U: { i: [0, 0, 0], m: [0, 0, 0], r: CURL2, p: CURL3, t: T_IN, s: 0 },
  V: { i: [0, 0, 0], m: [0, 0, 0], r: CURL2, p: CURL3, t: T_IN, s: 14 },
  W: { i: [0, 0, 0], m: [0, 0, 0], r: [0, 0, 0], p: CURL3, t: { abd: 18, opp: 66, mcp: 40, ip: 24 }, s: 12 },
  X: { i: [10, 92, 64], m: CURL, r: CURL2, p: CURL3, t: T_IN, s: 0 },
  K: { i: [0, 0, 0], m: [0, 0, 0], r: CURL2, p: CURL3, t: { abd: 8, opp: 34, mcp: 0, ip: 0 }, s: 12 },
  G: { i: [0, 0, 0], m: CURL, r: CURL2, p: CURL3, t: { abd: 20, opp: 20, mcp: 0, ip: 0 }, s: 0 },
  Y: { i: CURL, m: [95, 100, 60], r: CURL2, p: [0, 0, 0], t: { abd: 88, opp: 0, mcp: 0, ip: 0 }, s: 10 },
  // configurações extras (sinais e números)
  '1': { i: [0, 0, 0], m: CURL, r: CURL2, p: CURL3, t: T_IN, s: 0 },
  '4': { i: [0, 0, 0], m: [0, 0, 0], r: [0, 0, 0], p: [0, 0, 0], t: { abd: 10, opp: 80, mcp: 50, ip: 32 }, s: 10 },
  joia: { i: CURL, m: [95, 100, 60], r: CURL2, p: CURL3, t: { abd: 70, opp: 0, mcp: -6, ip: -10 }, s: 0 },
};

// Nomes dos 16 ossos. Uma mão GLB (fase 2) precisa usar estes mesmos nomes
// para que as poses em ângulos continuem funcionando.
export const BONES = [
  'punho',
  'indicador_1', 'indicador_2', 'indicador_3',
  'medio_1', 'medio_2', 'medio_3',
  'anelar_1', 'anelar_2', 'anelar_3',
  'minimo_1', 'minimo_2', 'minimo_3',
  'polegar_1', 'polegar_2', 'polegar_3',
];
const FINGER_BONES = { i: 'indicador', m: 'medio', r: 'anelar', p: 'minimo' };

function makeMaterial(color) {
  // fosco, macio, com um sheen leve: o "vinil" dos emojis 3D
  return new THREE.MeshPhysicalMaterial({
    color, roughness: 0.62, metalness: 0,
    sheen: 0.6, sheenRoughness: 0.55, sheenColor: new THREE.Color('#fff1e6'),
    clearcoat: 0.08, clearcoatRoughness: 0.6,
  });
}

/** Mão procedural: formas arredondadas e gordinhas, estilo emoji 3D. */
export class Hand {
  constructor({ color, mirrored = false }) {
    this.root = new THREE.Group();
    this.wrist = new THREE.Group();
    this.wrist.name = 'punho';
    this.root.add(this.wrist);
    this.wrist.scale.setScalar(1.3);
    if (mirrored) this.root.scale.x = -1;
    this.mat = makeMaterial(color);

    const cap = (r, len) => {
      const g = new THREE.CapsuleGeometry(r, len, 12, 24);
      g.translate(0, len / 2 + r * 0.12, 0);
      return new THREE.Mesh(g, this.mat);
    };

    // antebraço: tubo longo que sai do quadro, afinando um pouco perto do punho
    const armG = new THREE.CapsuleGeometry(0.47, 5.4, 16, 32);
    const pos = armG.attributes.position;
    for (let n = 0; n < pos.count; n++) {
      const y = pos.getY(n); // -3.17..3.17 ; perto do punho (y alto) fica mais fino
      const k = 1 - 0.14 * THREE.MathUtils.smoothstep(y, -1, 3);
      pos.setX(n, pos.getX(n) * k); pos.setZ(n, pos.getZ(n) * k * 0.86);
    }
    armG.computeVertexNormals();
    const arm = new THREE.Mesh(armG, this.mat);
    arm.position.y = -2.95;
    this.wrist.add(arm);

    // palma: bloco arredondado gordinho + "almofada" do punho
    const palm = new THREE.Mesh(new RoundedBoxGeometry(1.2, 1.04, 0.62, 10, 0.3), this.mat);
    palm.position.set(0, 0.46, 0);
    this.wrist.add(palm);
    const heel = new THREE.Mesh(new THREE.SphereGeometry(0.46, 32, 24), this.mat);
    heel.scale.set(1.04, 0.72, 0.66);
    this.wrist.add(heel);
    const thenar = new THREE.Mesh(new THREE.SphereGeometry(0.3, 28, 20), this.mat);
    thenar.position.set(0.3, 0.22, 0.12); thenar.scale.set(1, 1.2, 0.8);
    this.wrist.add(thenar);

    this.fingers = {};
    const spec = [
      ['i', 0.39, [0.28, 0.19, 0.15], 0.188],
      ['m', 0.13, [0.32, 0.21, 0.16], 0.194],
      ['r', -0.13, [0.29, 0.2, 0.15], 0.186],
      ['p', -0.38, [0.2, 0.15, 0.12], 0.165],
    ];
    for (const [k, x, lens, rad] of spec) {
      const mcp = new THREE.Group();
      mcp.position.set(x, 0.9 - Math.abs(x) * 0.22, 0.02);
      mcp.name = FINGER_BONES[k] + '_1';
      this.wrist.add(mcp);
      let parent = mcp; const joints = [mcp];
      lens.forEach((L, j) => {
        parent.add(cap(rad * (1 - j * 0.04), L));
        if (j < lens.length - 1) {
          const nxt = new THREE.Group();
          nxt.position.y = L + rad * 0.12;
          nxt.name = FINGER_BONES[k] + '_' + (j + 2);
          parent.add(nxt); parent = nxt; joints.push(nxt);
        }
      });
      this.fingers[k] = { joints, baseX: x };
    }
    // polegar
    const tBase = new THREE.Group(); tBase.position.set(0.46, 0.16, 0.1); tBase.name = 'polegar_1';
    this.wrist.add(tBase);
    tBase.add(cap(0.23, 0.18));
    const tMcp = new THREE.Group(); tMcp.position.y = 0.3; tMcp.name = 'polegar_2'; tBase.add(tMcp);
    tMcp.add(cap(0.205, 0.16));
    const tIp = new THREE.Group(); tIp.position.y = 0.24; tIp.name = 'polegar_3'; tMcp.add(tIp);
    tIp.add(cap(0.19, 0.12));
    this.thumb = { base: tBase, mcp: tMcp, ip: tIp };

    this.cur = flat(SHAPES.relax); this.tgt = this.cur.slice(); this.vel = this.cur.map(() => 0);
    this.apply();
  }
  setColor(c) { this.mat.color.set(c); }
  shape(name) { this.tgt = flat(SHAPES[name] || SHAPES.relax); }
  snap(name) { this.shape(name); this.cur = this.tgt.slice(); this.vel.fill(0); this.apply(); }
  /** mola criticamente amortecida (ω≈18 rad/s, assenta em ~0,2 s) */
  update(dt, omega = 18) {
    // subpassos de no máximo 1/120 s: estável e em tempo real mesmo em aparelhos lentos
    const w = omega; const steps = Math.max(1, Math.ceil(dt * 120)); const h = dt / steps;
    for (let k = 0; k < steps; k++) {
      for (let n = 0; n < this.cur.length; n++) {
        const x = this.cur[n] - this.tgt[n];
        const a = -w * w * x - 2 * w * this.vel[n];
        this.vel[n] += a * h; this.cur[n] += this.vel[n] * h;
      }
    }
    this.apply();
  }
  apply() {
    const c = this.cur; let n = 0;
    const spread = c[16];
    for (const k of ['i', 'm', 'r', 'p']) {
      const f = this.fingers[k];
      f.joints[0].rotation.set(D(c[n]), 0, D(-spread * f.baseX * 2.4));
      f.joints[1].rotation.x = D(c[n + 1]);
      f.joints[2].rotation.x = D(c[n + 2]);
      n += 3;
    }
    const [abd, opp, mcp, ip] = c.slice(12, 16);
    this.thumb.base.rotation.set(D(opp * 0.55), D(-opp * 0.9), D(-abd - 8));
    this.thumb.mcp.rotation.set(D(mcp), 0, D(opp * 0.25));
    this.thumb.ip.rotation.x = D(ip);
  }
}

export function flat(s) {
  const o = [];
  for (const k of ['i', 'm', 'r', 'p']) o.push(...s[k]);
  o.push(s.t.abd, s.t.opp, s.t.mcp, s.t.ip, s.s);
  return o;
}

/**
 * Fase 2: mão modelada (GLB) com esqueleto de 16 ossos nomeados como em BONES.
 * Usa as mesmas poses em ângulos. Se o arquivo não existir, quem chama continua com a mão procedural.
 */
export async function loadGLBHand(url, { color, mirrored = false }) {
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const gltf = await new GLTFLoader().loadAsync(url);
  const bones = {};
  gltf.scene.traverse((o) => { if (BONES.includes(o.name)) bones[o.name] = o; });
  if (BONES.some((b) => !bones[b])) throw new Error('GLB sem os 16 ossos esperados');
  const proc = new Hand({ color, mirrored }); // reaproveita mola e conversão de ângulos
  const mat = makeMaterial(color);
  gltf.scene.traverse((o) => { if (o.isMesh) o.material = mat; });
  proc.wrist.clear();
  proc.wrist.add(gltf.scene);
  proc.mat = mat;
  for (const k of ['i', 'm', 'r', 'p']) {
    const b = FINGER_BONES[k];
    proc.fingers[k].joints = [bones[b + '_1'], bones[b + '_2'], bones[b + '_3']];
  }
  proc.thumb = { base: bones.polegar_1, mcp: bones.polegar_2, ip: bones.polegar_3 };
  proc.apply();
  return proc;
}
