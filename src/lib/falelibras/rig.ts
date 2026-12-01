// O que as mãos 3D sabem fazer (espelho de falelibras-src/src/hand.js e moves.js; um teste confere).
export const SHAPES = ["5", "relax", "open", "A", "S", "B", "C", "D", "E", "F", "I", "L", "M", "N", "O", "R", "T", "U", "V", "W", "X", "K", "G", "Y", "1", "4", "joia"] as const;
export const MOVES = ["shake", "wave", "j", "z", "side", "sideShake", "down", "hop", "cedilha", "nod", "wag", "point", "thanks", "circle", "up", "downward", "forward", "back", "tap", "twist", "sideways"] as const;

export type Passo = { shape: string; rx?: number; ry?: number; rz?: number; move?: string; ms?: number };
const clamp = (v: unknown, a: number, b: number) => { const n = Number(v); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : 0; };
const round = (n: number) => Math.round(n * 100) / 100;

/** Limpa os passos vindos do modelo: só configurações e movimentos que existem, ângulos e tempos razoáveis. */
export function limparPassos(raw: unknown): Passo[] {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 6).flatMap((p: Record<string, unknown>) => {
    const shape = String(p?.shape ?? "");
    if (!(SHAPES as readonly string[]).includes(shape)) return [];
    const out: Passo = { shape };
    for (const k of ["rx", "ry", "rz"] as const) { const v = round(clamp(p[k], -1.6, 1.6)); if (v) out[k] = v; }
    const move = String(p?.move ?? "");
    if ((MOVES as readonly string[]).includes(move)) out.move = move;
    out.ms = Math.round(clamp(p.ms ?? 800, 300, 2000));
    return [out];
  });
}
