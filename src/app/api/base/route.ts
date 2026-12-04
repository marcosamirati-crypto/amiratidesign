import { createHash, createPrivateKey, sign } from "node:crypto";

// Base Future (/basefutureadmin → /base): o palco manda o slide atual para cá; o servidor confere a senha,
// assina o comando (ECDSA P-256) e o retransmite pelo Supabase Realtime. Os celulares só obedecem a comandos
// assinados, então ninguém da plateia consegue passar slides ou fazer os celulares tremerem.
export const dynamic = "force-dynamic";

const PASS_HASH = "125c944fa77840b33948e59982c39a5a7592cd643445e31a58eb35e602093b18";
const TOPIC = "basefuture-2027";

export async function POST(req: Request): Promise<Response> {
  let body: { pw?: string; i?: number; buzz?: boolean };
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "json" }, 400);
  }
  if (!body.pw || createHash("sha256").update(body.pw.trim()).digest("hex") !== PASS_HASH) {
    return json({ ok: false, error: "senha" }, 401);
  }
  const jwk = process.env.BF_SIGN_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!jwk || !url || !anon) return json({ ok: false, error: "config" }, 500);

  const i = Math.max(0, Math.min(500, Math.floor(Number(body.i) || 0)));
  const msg = JSON.stringify({ i, buzz: !!body.buzz, ts: Date.now() });
  const key = createPrivateKey({ key: JSON.parse(jwk), format: "jwk" });
  const sig = sign("sha256", Buffer.from(msg), { key, dsaEncoding: "ieee-p1363" }).toString("base64");

  const r = await fetch(`${url}/realtime/v1/api/broadcast`, {
    method: "POST",
    headers: { apikey: anon, Authorization: `Bearer ${anon}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messages: [{ topic: TOPIC, event: "cmd", payload: { msg, sig } }] }),
  });
  return json({ ok: r.ok, status: r.status }, r.ok ? 200 : 502);
}

function json(o: unknown, status = 200): Response {
  return new Response(JSON.stringify(o), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}
