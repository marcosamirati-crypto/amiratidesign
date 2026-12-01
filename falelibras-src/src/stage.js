import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Hand, loadGLBHand } from './hand.js';
import { MOVES } from './moves.js';

export const TONES = [
  { id: 'amarelo', name: 'Clássico', c: '#F6C945' },
  { id: 'clara', name: 'Clara', c: '#F6D3BD' },
  { id: 'media-clara', name: 'Média clara', c: '#E8B48E' },
  { id: 'media', name: 'Média', c: '#C98E62' },
  { id: 'media-escura', name: 'Média escura', c: '#9A6440' },
  { id: 'escura', name: 'Escura', c: '#5F3C27' },
];

const E = (x, y, z) => new THREE.Euler(x, y, z, 'ZYX');
// Poses do punho. As duas mãos usam a mesma pose; a esquerda é espelhada (scale.x = -1).
const POSES = {
  // repouso: dois punhos vindos das laterais, quase se tocando no centro
  idle: { R: { p: [1.45, 0.05, 0], r: E(0.1, -0.45, 1.66) }, L: { p: [1.45, 0.05, 0], r: E(0.1, -0.45, 1.66) }, rs: 'S', ls: 'S' },
  // ouvindo: mãos relaxadas, um pouco erguidas e abertas
  // ouvindo: as mãos sobem das laterais, relaxadas, palmas para a frente (atentas)
  listen: { R: { p: [1.55, -0.75, 0.3], r: E(-0.12, 0.2, 0.62) }, L: { p: [1.55, -0.75, 0.3], r: E(-0.12, 0.2, 0.62) }, rs: 'relax', ls: 'relax' },
  // sinalizando: dominante no centro; a outra descansa fora do quadro, embaixo à esquerda
  sign: { R: { p: [0.2, -0.15, 0.4], r: E(-0.1, -0.1, 0.14) }, L: { p: [3.4, -7.5, -0.4], r: E(0.1, -0.5, 0.75) }, rs: 'relax', ls: 'S' },
  enter: { R: { p: [6.5, -0.2, 0], r: E(0.1, -0.45, 1.66) }, L: { p: [6.5, -0.2, 0], r: E(0.1, -0.45, 1.66) }, rs: 'S', ls: 'S' },
};

const wait = (ms, signal) => new Promise((res) => {
  const t = setTimeout(res, ms);
  signal && signal.addEventListener('abort', () => { clearTimeout(t); res(); }, { once: true });
});

export function createStage(container, opts = {}) {
  const reduced = !!opts.reducedMotion;
  const still = !!opts.still;
  let color = opts.color || TONES[2].c;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: still });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.domElement.setAttribute('role', 'img');
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.42;
  // luz de estúdio suave: key quente, rim frio, preenchimento de baixo
  const key = new THREE.DirectionalLight('#fff3ea', 2.0); key.position.set(-4, 6, 6); scene.add(key);
  const rim = new THREE.DirectionalLight('#f4f7ff', 1.0); rim.position.set(5, 2, -3); scene.add(rim);
  scene.add(new THREE.HemisphereLight('#ffffff', '#f1e4da', 0.7));
  const fill = new THREE.DirectionalLight('#fff8f2', 0.55); fill.position.set(0, -4, 6); scene.add(fill); // preenche o lado de baixo do braço

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 13);

  const world = new THREE.Group(); scene.add(world); // world.scale.x = -1 no modo espelhado
  let R = new Hand({ color });
  let L = new Hand({ color, mirrored: true });
  world.add(R.root, L.root);

  // fase 2: se existir uma mão modelada, troca o rig procedural por ela
  if (opts.glbUrl) {
    Promise.all([loadGLBHand(opts.glbUrl, { color }), loadGLBHand(opts.glbUrl, { color, mirrored: true })])
      .then(([r, l]) => {
        for (const [o, n] of [[R, r], [L, l]]) { n.wrist.position.copy(o.wrist.position); n.wrist.quaternion.copy(o.wrist.quaternion); n.tgt = o.tgt; n.cur = o.cur.slice(); }
        world.remove(R.root, L.root); R = r; L = l; world.add(R.root, L.root);
      })
      .catch(() => { /* sem GLB: segue a mão procedural */ });
  }

  const ws = { R: { p: new THREE.Vector3(), q: new THREE.Quaternion() }, L: { p: new THREE.Vector3(), q: new THREE.Quaternion() } };
  let pose = 'enter';
  const tgt = (s) => { const P = POSES[pose][s]; return { p: new THREE.Vector3(...P.p), q: new THREE.Quaternion().setFromEuler(P.r) }; };
  function setPose(name, snap = false) {
    pose = name;
    R.shape(POSES[name].rs); L.shape(POSES[name].ls);
    if (snap) {
      for (const s of ['R', 'L']) { const t = tgt(s); ws[s].p.copy(t.p); ws[s].q.copy(t.q); }
      R.snap(POSES[name].rs); L.snap(POSES[name].ls);
    }
  }
  setPose(still || reduced ? 'idle' : 'enter', true);

  // movimento corrente da mão dominante
  let move = null, moveT = 0, moveDur = 1;
  const rotOffT = new THREE.Vector3(), rotOff = new THREE.Vector3();
  let bumpT = -1; // soquinho da entrada

  function resize() {
    const w = container.clientWidth || 1, h = container.clientHeight || 1;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // em telas estreitas, afasta a câmera para os dois punhos caberem
    const a = w / h;
    camera.position.z = a < 1.05 ? 13 * Math.min(1.75, 1.05 / Math.max(0.55, a)) : 13;
    camera.position.y = 0.15;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(container); resize();

  const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpV = new THREE.Vector3();
  let tAll = 0, last = performance.now(), raf = 0, visible = true;
  function frame(now) {
    const dt = Math.min(0.12, (now - last) / 1000); last = now; tAll += dt;
    const k = 1 - Math.exp(-dt * (reduced ? 30 : 9));
    for (const [s, H] of [['R', R], ['L', L]]) {
      const t = tgt(s); const st = ws[s];
      st.p.lerp(t.p, k); st.q.slerp(t.q, k);
      H.wrist.position.copy(st.p); H.wrist.quaternion.copy(st.q);
      if (!reduced && pose !== 'sign') H.wrist.position.y += Math.sin(tAll * 1.6 + (s === 'L' ? 0.6 : 0)) * 0.035; // respiração
      if (!reduced && pose === 'listen') { tmpE.set(0, 0, Math.sin(tAll * 2.4 + (s === 'L' ? 1.2 : 0)) * 0.035); tmpQ.setFromEuler(tmpE); H.wrist.quaternion.multiply(tmpQ); }
    }
    // soquinho: os nós dos dedos se encontram e voltam
    if (bumpT >= 0) {
      bumpT += dt;
      const u = bumpT / 0.5; const b = u < 1 ? Math.sin(u * Math.PI) * (u < 0.5 ? 1 : 0.8) : 0;
      R.wrist.position.x -= b * 0.3; L.wrist.position.x -= b * 0.3;
      if (u >= 1) bumpT = -1;
    }
    rotOff.lerp(rotOffT, k);
    if (pose === 'sign') {
      tmpE.set(rotOff.x, rotOff.y, rotOff.z); tmpQ.setFromEuler(tmpE); R.wrist.quaternion.multiply(tmpQ);
      if (move) {
        moveT = Math.min(1, moveT + dt / moveDur);
        const o = move(moveT);
        R.wrist.position.add(tmpV.set(o.x || 0, o.y || 0, o.z || 0));
        tmpE.set(o.rx || 0, o.ry || 0, o.rz || 0); tmpQ.setFromEuler(tmpE); R.wrist.quaternion.multiply(tmpQ);
      }
    }
    R.update(dt); L.update(dt);
    renderer.render(scene, camera);
    if (!still && visible) raf = requestAnimationFrame(frame);
  }
  const loop = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible && !still) loop(); });
  if (!still) loop();

  let seq = null;
  const api = {
    canvas: renderer.domElement,
    setColor(c) { color = c; R.setColor(c); L.setColor(c); if (still) frame(performance.now()); },
    setMirror(on) { world.scale.x = on ? -1 : 1; if (still) frame(performance.now()); },
    pose(name, snap = false) { cancel(); setPose(name, snap); rotOffT.set(0, 0, 0); move = null; },
    /** entrada: os braços deslizam das laterais e fazem um soquinho leve */
    enter() {
      if (reduced || still) { setPose('idle', true); return; }
      setPose('enter', true);
      setTimeout(() => setPose('idle'), 80);
      setTimeout(() => { bumpT = 0; }, 820);
    },
    /** mostra um único passo parado (usado pela revisão e pelos prints) */
    hold(step) {
      cancel(); setPose('sign', true);
      R.snap(step.shape); rotOff.set(step.rx || 0, step.ry || 0, step.rz || 0); rotOffT.copy(rotOff);
      move = step.move ? MOVES[step.move] : null; moveT = 0.5; moveDur = 1e9;
      frame(performance.now());
    },
    render() { frame(performance.now()); },
    /**
     * Toca a fila de sinais. onUnit(wordIndex, unitIndex) avisa a legenda.
     * Retorna false se foi interrompido.
     */
    async play(words, { speed = 1, onUnit = () => {}, settle = true } = {}) {
      cancel();
      const ctl = new AbortController(); seq = ctl; const sig = ctl.signal;
      const ms = (v) => v / speed;
      setPose('sign'); rotOffT.set(0, 0, 0); move = null;
      await wait(reduced ? 150 : 420, sig);
      for (let wi = 0; wi < words.length && !sig.aborted; wi++) {
        const units = words[wi].units;
        for (let ui = 0; ui < units.length && !sig.aborted; ui++) {
          const u = units[ui];
          onUnit(wi, ui);
          for (const st of u.steps) {
            if (sig.aborted) break;
            R.shape(st.shape); rotOffT.set(st.rx || 0, st.ry || 0, st.rz || 0);
            move = st.move ? MOVES[st.move] : null; moveT = 0; moveDur = ms(st.ms || 700) / 1000;
            await wait(ms(st.ms || 640), sig);
          }
          // entre duas letras seguidas, um pulinho marca a troca
          if (!u.pause && units[ui + 1] && !units[ui + 1].pause && words[wi].kind === 'spell') {
            move = MOVES.hop; moveT = 0; moveDur = ms(180) / 1000; await wait(ms(120), sig);
          }
        }
        if (wi < words.length - 1) { R.shape('relax'); move = null; rotOffT.set(0, 0, 0); await wait(ms(300), sig); }
      }
      if (sig.aborted) return false;
      move = null; rotOffT.set(0, 0, 0);
      onUnit(words.length, 0);
      await wait(ms(600), sig);
      if (sig.aborted) return false;
      if (settle) setPose('idle');
      seq = null;
      return true;
    },
    cancel,
  };
  function cancel() { if (seq) { seq.abort(); seq = null; } }
  return api;
}
