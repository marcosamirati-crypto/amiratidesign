import { agentEnabled, allow, clientKey, limparConversa, registrar } from "@/lib/falelibras/agent";
import { json, limparPalavra, readJson } from "@/lib/falelibras/http";
import { listar, PERFIS, storeMode, sugerir, usaveis, type Perfil } from "@/lib/falelibras/store";

// Fale Libras: sinais sugeridos pelo público.
// GET  ?palavra=casa   → sugestões (com votos, nível e parecer do agente)
// GET  ?usaveis=1      → a melhor sugestão confirmada de cada palavra (o tradutor usa isto)
// POST {palavra, conversa, perfil, autor} → o agente relê a conversa, dá o parecer e publica
export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET(req: Request): Promise<Response> {
  if (!storeMode()) return json({ ok: false, code: "unavailable" }, 503);
  const q = new URL(req.url).searchParams;
  try {
    if (q.get("usaveis")) return json({ ok: true, sinais: await usaveis() }, 200, "public, max-age=0, s-maxage=60, stale-while-revalidate=300");
    const palavra = q.get("palavra") ? limparPalavra(q.get("palavra")) : null;
    return json({ ok: true, modo: storeMode(), sugestoes: await listar(palavra) });
  } catch (e) {
    console.warn("[falelibras] lista falhou:", e instanceof Error ? e.message : e);
    return json({ ok: false, code: "store" }, 502);
  }
}

export async function POST(req: Request): Promise<Response> {
  if (!storeMode() || !agentEnabled()) return json({ ok: false, code: "unavailable" }, 503);
  if (!allow("pub:" + clientKey(req), 6, 30)) return json({ ok: false, code: "rate_limited" }, 429);
  const body = await readJson(req);
  const palavra = limparPalavra(body?.palavra);
  const perfil = String(body?.perfil ?? "") as Perfil;
  const conversa = limparConversa(body?.conversa);
  if (!body || !palavra || !PERFIS.includes(perfil) || conversa.filter((m) => m.de === "pessoa").length < 1) return json({ ok: false, code: "bad_request" }, 400);
  const autor = String(body.autor ?? "").replace(/\s+/g, " ").trim().slice(0, 40) || null;
  try {
    const r = await registrar(palavra, conversa);
    if (!r.publicavel) return json({ ok: false, code: "not_publishable", motivo: r.motivo }, 422);
    const id = await sugerir({ palavra, glosa: r.glosa, ficha: r.ficha, passos: r.passos, parecer: r.parecer, perfil, autor });
    return json({ ok: true, id, glosa: r.glosa, ficha: r.ficha, passos: r.passos, parecer: r.parecer });
  } catch (e) {
    console.warn("[falelibras] publicar falhou:", e instanceof Error ? e.message : e);
    return json({ ok: false, code: "upstream" }, 502);
  }
}
