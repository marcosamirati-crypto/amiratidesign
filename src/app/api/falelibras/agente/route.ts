import { agentEnabled, allow, clientKey, entrevistar, limparConversa } from "@/lib/falelibras/agent";
import { json, limparPalavra, readJson } from "@/lib/falelibras/http";

// Fale Libras: uma rodada da entrevista do aprendiz com quem está ensinando um sinal.
export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function POST(req: Request): Promise<Response> {
  if (!agentEnabled()) return json({ ok: false, code: "unavailable" }, 503);
  if (!allow(clientKey(req))) return json({ ok: false, code: "rate_limited" }, 429);
  const body = await readJson(req);
  const palavra = limparPalavra(body?.palavra);
  if (!body || !palavra) return json({ ok: false, code: "bad_request" }, 400);
  try {
    return json({ ok: true, ...(await entrevistar(palavra, limparConversa(body.conversa))) });
  } catch (e) {
    console.warn("[falelibras] agente falhou:", e instanceof Error ? e.message : e);
    return json({ ok: false, code: "upstream" }, 502);
  }
}
