import "server-only";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { nivel, pontos, usavel, type Contagem, type Nivel } from "./nivel";
import type { Ficha, Parecer } from "./agent";
import type { Passo } from "./rig";

// Onde ficam as sugestões: Supabase (migração 0006). Sem Supabase, só em desenvolvimento,
// uma memória temporária para testar a tela (some quando o servidor reinicia).

export const PERFIS = ["surda", "interprete", "estudante", "ouvinte", "outro"] as const;
export type Perfil = (typeof PERFIS)[number];

type Linha = Contagem & {
  id: string; created_at: string; palavra: string; glosa: string; ficha: Ficha; passos: Passo[];
  parecer: Parecer | null; perfil: Perfil; autor: string | null;
};
export type Sugestao = Linha & { nivel: Nivel; pontos: { pos: number; neg: number } };

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const db = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
export const storeMode = (): "supabase" | "memoria" | null => (db ? "supabase" : process.env.NODE_ENV !== "production" ? "memoria" : null);

// ---------- memória (só desenvolvimento) ----------
const mem: { s: Omit<Linha, keyof Contagem>[]; v: Map<string, { valor: number; perfil: Perfil }> } = { s: [], v: new Map() };
function memLista(palavra: string | null): Linha[] {
  return mem.s.filter((s) => !palavra || s.palavra === palavra).map((s) => {
    const c: Contagem = { concordo: 0, discordo: 0, concordo_surdas: 0, discordo_surdas: 0, concordo_interpretes: 0, discordo_interpretes: 0 };
    for (const [k, v] of mem.v) {
      if (!k.startsWith(s.id + ":")) continue;
      const lado = v.valor > 0 ? "concordo" : "discordo";
      c[lado]++;
      if (v.perfil === "surda") c[`${lado}_surdas`]++;
      if (v.perfil === "interprete") c[`${lado}_interpretes`]++;
    }
    return { ...s, ...c };
  }).reverse();
}

const comNivel = (l: Linha): Sugestao => ({ ...l, nivel: nivel(l, l.parecer?.veredito), pontos: pontos(l, l.parecer?.veredito) });

export async function listar(palavra: string | null): Promise<Sugestao[]> {
  if (db) {
    const { data, error } = await db.rpc("libras_lista", { p_palavra: palavra, p_limite: 300 }).abortSignal(AbortSignal.timeout(6000));
    if (error) throw new Error("lista: " + (error.code ?? error.message));
    return (data as Linha[]).map(comNivel);
  }
  return memLista(palavra).map(comNivel);
}

/** A melhor sugestão usável de cada palavra, para o tradutor. */
export async function usaveis() {
  const todas = await listar(null);
  const best = new Map<string, Sugestao>();
  for (const s of todas) {
    if (!usavel(s.nivel) || !s.passos.length) continue;
    const cur = best.get(s.palavra);
    const score = (x: Sugestao) => (x.nivel === "conferida" ? 1000 : 0) + x.pontos.pos - x.pontos.neg;
    if (!cur || score(s) > score(cur)) best.set(s.palavra, s);
  }
  return [...best.values()].map((s) => ({ id: s.id, palavra: s.palavra, glosa: s.glosa, passos: s.passos, nivel: s.nivel, local: s.ficha.local ?? "", expressao: s.ficha.expressao ?? "" }));
}

export async function sugerir(x: { palavra: string; glosa: string; ficha: Ficha; passos: Passo[]; parecer: Parecer; perfil: Perfil; autor: string | null }): Promise<string> {
  if (db) {
    const { data, error } = await db.rpc("libras_sugerir", {
      p_palavra: x.palavra, p_glosa: x.glosa, p_ficha: x.ficha, p_passos: x.passos, p_parecer: x.parecer, p_perfil: x.perfil, p_autor: x.autor ?? "",
    }).abortSignal(AbortSignal.timeout(6000));
    if (error) throw new Error("sugerir: " + (error.code ?? error.message));
    return String(data);
  }
  const id = randomUUID();
  mem.s.push({ id, created_at: new Date().toISOString(), ...x });
  return id;
}

export async function votar(id: string, votante: string, valor: -1 | 0 | 1, perfil: Perfil): Promise<void> {
  if (db) {
    const { error } = await db.rpc("libras_votar", { p_sugestao: id, p_votante: votante, p_valor: valor, p_perfil: perfil }).abortSignal(AbortSignal.timeout(6000));
    if (error) throw new Error("votar: " + (error.code ?? error.message));
    return;
  }
  if (!mem.s.some((s) => s.id === id)) throw new Error("votar: not found");
  if (valor === 0) mem.v.delete(id + ":" + votante); else mem.v.set(id + ":" + votante, { valor, perfil });
}
