import { allow, clientKey } from "@/lib/falelibras/agent";
import { json, readJson } from "@/lib/falelibras/http";
import { PERFIS, storeMode, votar, type Perfil } from "@/lib/falelibras/store";

// Fale Libras: concordar ou discordar de um sinal sugerido. Um voto por aparelho (identificador aleatório).
export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(req: Request): Promise<Response> {
  if (!storeMode()) return json({ ok: false, code: "unavailable" }, 503);
  if (!allow("voto:" + clientKey(req), 60, 400)) return json({ ok: false, code: "rate_limited" }, 429);
  const b = await readJson(req);
  const id = String(b?.id ?? ""), votante = String(b?.votante ?? ""), perfil = String(b?.perfil ?? "") as Perfil;
  const valor = Number(b?.valor);
  if (!UUID.test(id) || !/^[a-z0-9-]{16,64}$/i.test(votante) || ![-1, 0, 1].includes(valor) || !PERFIS.includes(perfil)) return json({ ok: false, code: "bad_request" }, 400);
  try {
    await votar(id, votante, valor as -1 | 0 | 1, perfil);
    return json({ ok: true });
  } catch (e) {
    console.warn("[falelibras] voto falhou:", e instanceof Error ? e.message : e);
    return json({ ok: false, code: "store" }, 502);
  }
}
