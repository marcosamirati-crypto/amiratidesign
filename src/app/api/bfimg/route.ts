// Base Future: serve as fotos (Unsplash, licença livre) a partir do próprio domínio, redimensionadas e
// guardadas no cache da Vercel. Assim o telão não depende do site do Unsplash na hora do evento.
export const dynamic = "force-dynamic";

const ALLOWED = new Set<string>(["1506863530036-1efeddceb993", "1508186505214-1d70be5ad7ba", "1509967419530-da38b4704bc6", "1511945863317-d60e146e9016", "1527203561188-dae1bc1a417f", "1533933269825-da140ad3132f", "1543366749-ad19659450ef", "1552793084-49132af00ff1", "1565589374536-36aa277e14cb", "1577746838851-816a43ca8733", "1581182800629-7d90925ad072", "1581182830442-e8bc7babbf15", "1591197415080-d849883ecb27", "1597280597271-991f6bdff6b0", "1613730317814-1cede28e0151", "1632765866070-3fadf25d3d5b", "1656473031945-0ae8ce423c90", "1672243167888-39e2322bc906", "1676537802425-4d44f8b3bc18", "1692210496434-f93d4e847a71", "1717884092321-8524dadb2748", "1745450055705-f0f7c114b65c", "1767620430074-999edde52fd2", "1775217943885-5200d565dc10", "1775305234902-da8ec107aeb2", "1775305381853-00047168f094"]);

export async function GET(req: Request): Promise<Response> {
  const u = new URL(req.url);
  const id = u.searchParams.get("p") || "";
  const w = Math.max(200, Math.min(2400, Number(u.searchParams.get("w")) || 1920));
  if (!ALLOWED.has(id)) return new Response("not found", { status: 404 });
  const img = await fetch(`https://images.unsplash.com/photo-${id}?w=${w}&q=78&fm=jpg&fit=max`);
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
