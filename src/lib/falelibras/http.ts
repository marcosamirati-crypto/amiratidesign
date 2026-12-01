export const json = (body: unknown, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": cache } });

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try { const b = await req.json(); return b && typeof b === "object" ? (b as Record<string, unknown>) : null; } catch { return null; }
}

/** Palavra em português: minúsculas, só letras, espaços e hífen. */
export function limparPalavra(v: unknown): string | null {
  const p = String(v ?? "").toLowerCase().normalize("NFC").replace(/[^a-zà-úç\s-]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  return p.length >= 1 ? p : null;
}
