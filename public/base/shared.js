// Base Future · Previsões para 2027 — dados e tempo real compartilhados entre /base (plateia) e /basefutureadmin (palco).
// Tempo real: Supabase Realtime (broadcast), o mesmo usado pelo /zito. Nada é gravado no banco.
window.BF = (function () {
  const STAGES = {
    abertura: { nome: "Abertura", bg: "#EEF2F5", ink: "#0A0F1A", acc: "#5B7488", soft: "#A3C5CE" },
    ilikia: { nome: "Ilíkia · Alex Moreira", bg: "#F5F2EC", ink: "#2E362E", acc: "#525A4A", soft: "#B49F84" }, // paleta da apresentação original do Alex
    consumo: { nome: "Comportamento de consumo", bg: "#E8F0F8", ink: "#0A1E33", acc: "#2B6CB0", soft: "#8DCCFF" },
    dinamica: { nome: "Dinâmica", bg: "#EAF1F4", ink: "#0A1A22", acc: "#2F7A8A", soft: "#9FD3DC" },
    jornada: { nome: "Jornada do paciente 2027", bg: "#E4EAF3", ink: "#08162B", acc: "#1D4E8F", soft: "#9DB4D6" },
    pitch: { nome: "Pitch", bg: "#0B1324", ink: "#F3F6FA", acc: "#8DCCFF", soft: "#2A3A57", dark: true },
    intervalo: { nome: "Intervalo", bg: "#F2F2EF", ink: "#1A1A18", acc: "#8A7F6A", soft: "#D9D3C4" },
    galderma: { nome: "Galderma", bg: "#F1F1F1", ink: "#111111", acc: "#555555", soft: "#C9C9C9" },
  };

  const CRONO = [
    { h: "09:15", f: "10:30", t: "Base Educação · William Bermejo", s: "Abertura + análise de estado atual", st: "abertura" },
    { h: "10:30", f: "11:30", t: "Ilíkia · Alex Moreira", s: "Mercado, economia e sua estratégia", st: "ilikia" },
    { h: "11:30", f: "12:30", t: "Base Educação · William Bermejo", s: "Movimento de comportamento de consumo 2027", st: "consumo" },
    { h: "12:30", f: "14:30", t: "Almoço", s: "Intervalo", st: "intervalo", key: "almoco" },
    { h: "14:30", f: "15:00", t: "Base Educação · William Bermejo", s: "Dinâmica", st: "dinamica" },
    { h: "15:00", f: "16:00", t: "Base Educação · William Bermejo", s: "Jornada do Paciente 2027", st: "jornada" },
    { h: "16:00", f: "16:30", t: "Pitch", s: "Apresentação da oferta", st: "pitch" },
    { h: "16:30", f: "17:30", t: "Coffee break", s: "Intervalo", st: "intervalo", key: "coffee" },
    { h: "17:30", f: "18:30", t: "Galderma", s: "Diego Duarte", st: "galderma" },
    { h: "18:30", f: "20:30", t: "Confraternização", s: "Encerramento da programação", st: "intervalo", key: "fim" },
  ];

  const CH = "basefuture-2027";
  async function connect(onMsg) {
    const cfg = await fetch("/api/zito/config").then((r) => r.json());
    if (!cfg.url || !cfg.anon) throw new Error("Supabase indisponível");
    const sb = window.supabase.createClient(cfg.url, cfg.anon, { realtime: { params: { eventsPerSecond: 20 } } });
    const ch = sb.channel(CH, { config: { broadcast: { self: false } } });
    ch.on("broadcast", { event: "*" }, (p) => onMsg(p.event, p.payload));
    await new Promise((ok) => ch.subscribe((s) => s === "SUBSCRIBED" && ok()));
    return { send: (event, payload) => ch.send({ type: "broadcast", event, payload }) };
  }

  // Chave pública: o celular só obedece a comandos assinados pelo servidor (/api/base).
  const PUB = { kty: "EC", crv: "P-256", x: "3iG1Fzx0UcLexqrmdptWG31tXls7PgdxojQBGsykPak", y: "R45aN5gLrj6kibseZdnKWDIlbtk-NuXPs-x3ioijR08" };
  let pubKey = null;
  async function verify(p) {
    try {
      pubKey = pubKey || (await crypto.subtle.importKey("jwk", PUB, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]));
      const sig = Uint8Array.from(atob(p.sig), (c) => c.charCodeAt(0));
      const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pubKey, sig, new TextEncoder().encode(p.msg));
      return ok ? JSON.parse(p.msg) : null;
    } catch (e) { return null; }
  }

  // Trocar a "rodada" apaga, na próxima abertura, os participantes e as respostas guardados nos celulares e no palco.
  const RODADA = "evento-2026-12-05";
  try { if (localStorage.getItem("bf_rodada") !== RODADA) { ["bf_me", "bf_v", "bf_i"].forEach((k) => localStorage.removeItem(k)); localStorage.setItem("bf_rodada", RODADA); } } catch (e) {}
  return { RODADA, verify, STAGES, CRONO, get SLIDES() { return window.BF_DECK; }, connect };
})();
