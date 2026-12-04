// Base Future: serve as fotos (Unsplash, licença livre) a partir do próprio domínio, redimensionadas e
// guardadas no cache da Vercel. Assim o telão não depende do site do Unsplash na hora do evento.
export const dynamic = "force-dynamic";

const ALLOWED = new Set<string>([
  "0fN7Fxv1eWA", "w4Dj3MshHQ0", "BjD63CxMH10", "FJuO9YRnYcQ", "R33u_uiD8ko", "vz9_J2MgHpU", "lUYlwpo_MCY",
  "FW3JHSiE1OU", "naeadAv0-mA", "ITZaYdrS_m0", "GG8i22DQTHw", "sLGYaQ_stMM", "7LAbLSKbkaQ", "OdoTnZnJD78",
  "pEDfqWuUmao", "BE8T2SkJkpk", "8Qpktlqqtsc", "aBAkST_ebhQ", "oifclaPX5oM",
  "QS9ZX5UnS14", "FjvXUeYf1AA", "4-UWyfTsFws", "aU_eOcelLhQ", "Lw-ahUKYhiY", "3jcqhX6cPjs", "6oU5SYnjfMQ",
  "Yi4Zs64l0tE", "62wQhEghaw0", "xZgkFQ4Hijc", "WCEMFqEIVek", "Hp-3N5Gl1Ak", "wVYnSXIil6U",
  "YLplJ9m_RKE", "bjhEcPDLu4A", "jA5133MsGA0", "8Swuf6xna0o", "1_vmH3pXmIQ", "NZidwCoAV2U", "4FLhlSG2uKY", "QNLG_bjs5rM",
]);

export async function GET(req: Request): Promise<Response> {
  const u = new URL(req.url);
  const id = u.searchParams.get("id") || "";
  const w = Math.max(200, Math.min(2400, Number(u.searchParams.get("w")) || 1920));
  if (!ALLOWED.has(id)) return new Response("not found", { status: 404 });
  const d = await fetch(`https://unsplash.com/photos/${id}/download?force=true`, { redirect: "manual" });
  const loc = d.headers.get("location");
  if (!loc) return new Response("upstream " + d.status, { status: 502 });
  const src = new URL(loc);
  src.searchParams.delete("force");
  src.searchParams.set("w", String(w));
  src.searchParams.set("q", "78");
  src.searchParams.set("fm", "jpg");
  src.searchParams.set("fit", "max");
  const img = await fetch(src.toString());
  if (!img.ok || !img.body) return new Response("upstream " + img.status, { status: 502 });
  return new Response(img.body, {
    headers: {
      "Content-Type": img.headers.get("content-type") || "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "CDN-Cache-Control": "public, s-maxage=31536000, immutable",
      "X-Robots-Tag": "noindex",
    },
  });
}
