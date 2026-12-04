// Base Future · Previsões para 2027 — dados e tempo real compartilhados entre /base (plateia) e /basefutureadmin (palco).
// Tempo real: Supabase Realtime (broadcast), o mesmo usado pelo /zito. Nada é gravado no banco.
window.BF = (function () {
  const STAGES = {
    abertura: { nome: "Abertura", bg: "#EEF2F5", ink: "#0A0F1A", acc: "#5B7488", soft: "#A3C5CE" },
    ilikia: { nome: "Ilíkia · Alex Moreira", bg: "#ECE7DC", ink: "#1E2419", acc: "#4E5B44", soft: "#B9BFA7" },
    consumo: { nome: "Comportamento de consumo", bg: "#E8F0F8", ink: "#0A1E33", acc: "#2B6CB0", soft: "#8DCCFF" },
    dinamica: { nome: "Dinâmica", bg: "#EAF1F4", ink: "#0A1A22", acc: "#2F7A8A", soft: "#9FD3DC" },
    jornada: { nome: "Jornada do paciente 2027", bg: "#E3E9F2", ink: "#08162B", acc: "#1D3E6E", soft: "#9DB4D6" },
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

  // k = tipo de layout no telão; m = versão curta para o celular; buzz = celular treme ao chegar neste slide
  const SLIDES = [
    { st: "abertura", k: "capa", kick: "Base Educação apresenta", t: "Previsões\npara 2027", sub: "Aponte a câmera para o QR e entre.", qr: true, m: { t: "Bem-vindo(a) ao Base Future", s: "A palestra já vai começar. Deixe este celular por perto: ele vai participar." } },
    { st: "abertura", k: "video", t: "Vídeo de abertura", vimeo: "https://player.vimeo.com/video/1252653565?h=95287ad787&autoplay=1&title=0&byline=0&portrait=0", m: { t: "Olhe para o telão.", s: "O vídeo de abertura está começando." } },
    { st: "abertura", k: "palavra", t: "Abstratismo", m: { t: "Abstratismo", s: "" } },
    { st: "abertura", k: "frase", t: "Até você se tornar consciente, o inconsciente irá dirigir a sua vida. E isso você vai chamar de destino.", by: "Carl Gustav Jung", m: { t: "“E isso você vai chamar de destino.”", s: "Carl Gustav Jung" } },
    { st: "abertura", k: "titulo", kick: "A promessa", t: "Que você saia daqui\ncom ambição renovada…", m: { t: "A promessa", s: "Que você saia daqui com ambição renovada." } },
    { st: "abertura", k: "titulo", kick: "…e a convicção", t: "de que a vida pode às vezes até ser curta…\nmas nunca pequena.", buzz: true, m: { t: "Nunca pequena.", s: "A vida pode até ser curta." } },
    { st: "abertura", k: "titulo", kick: "2027", t: "2027 começa agora!", sub: "O seu “EU” do futuro está feliz por você estar aqui!", buzz: true, m: { t: "2027 começa agora!", s: "Bom encontro com ELE(A)!" } },
    { st: "abertura", k: "geracoes", kick: "A Base da nova era", t: "3 gerações de clínicas", m: { t: "3 gerações de clínicas", s: "Em qual a sua clínica está hoje?" } },
    { st: "abertura", k: "voto", kick: "Estado atual", t: "Hoje você é mais…", opts: ["Técnico", "Empresário"], poll: "estado", m: { t: "Hoje você é mais…", s: "Toque e responda. O resultado aparece no telão." } },
    { st: "abertura", k: "titulo", kick: "O único caminho que te mantém no jogo a partir de 2027 é…", t: "Masterizar seu\nconhecimento sobre negócios.", buzz: true, m: { t: "Masterizar negócios.", s: "O único caminho que te mantém no jogo em 2027." } },
    { st: "ilikia", k: "capa2", kick: "Perspectivas para profissionais injetores", t: "Estética 2027", sub: "o mercado, a economia e a sua estratégia · Alex Moreira", m: { t: "Estética 2027", s: "Alex Moreira · Ilíkia" } },
    { st: "ilikia", k: "numero", kick: "Mercado de injetáveis no Brasil", n: "≈ R$ 5,8 bi", t: "Quase R$ 6 bilhões por ano a preço de custo", src: "Fonte: IQVIA NRC Aesthetics, fev/2026; estimativa do autor para empresas não auditadas.", m: { t: "≈ R$ 5,8 bi", s: "é o mercado de injetáveis no Brasil por ano, a preço de custo." } },
    { st: "consumo", k: "capa2", kick: "Previsões de 2027", t: "Movimento de comportamento de consumo", sub: "William Bermejo · Base Educação", m: { t: "Comportamento de consumo", s: "William Bermejo" } },
    { st: "consumo", k: "faixas", kick: "Idade", t: "Evolução do consumo por faixa etária", poll: "faixa", opts: ["20 a 35", "35 a 45", "45+"], m: { t: "Qual a faixa da maioria das suas pacientes?", s: "Toque e responda." } },
    { st: "consumo", k: "decisoes", kick: "Plano de ação 2027", t: "5 decisões que você precisa tomar.", m: { t: "5 decisões", s: "Quem atender · O que vender · O que aprender · Onde investir · Como atrair" } },
    { st: "intervalo", k: "palavra", t: "Almoço + conexões", m: { t: "Almoço + conexões", s: "Voltamos às 14h30." } },
    { st: "dinamica", k: "palavra", t: "Dinâmica", buzz: true, m: { t: "Dinâmica!", s: "Fique com o celular na mão." } },
    { st: "jornada", k: "titulo", kick: "E se…", t: "Eu fosse você.", m: { t: "E se… eu fosse você?", s: "" } },
    { st: "jornada", k: "titulo", kick: "Lembrar que…", t: "Tudo começa por marketing\ne canais de aquisição!", m: { t: "Tudo começa por marketing.", s: "E canais de aquisição." } },
    { st: "jornada", k: "titulo", kick: "Você vai decidir diferente", t: "Se algo não muda,\nnada muda.", buzz: true, m: { t: "Se algo não muda, nada muda.", s: "" } },
    { st: "pitch", k: "oferta", kick: "Condição especial", t: "Marketing & Canais de Aquisição", buzz: true, m: { t: "R$ 4.990", s: "Garanta sua vaga com R$ 990. Bônus para as 10 primeiras." } },
    { st: "intervalo", k: "palavra", t: "Voltamos já.", m: { t: "Coffee break", s: "Voltamos às 17h30." } },
    { st: "galderma", k: "capa2", kick: "Base Educação apresenta", t: "Galderma", sub: "Diego Duarte · Gerente Nacional de Desenvolvimento de Negócios", m: { t: "Galderma", s: "Diego Duarte" } },
    { st: "intervalo", k: "palavra", t: "Obrigado.", m: { t: "Obrigado!", s: "Foi um prazer ter você no Base Future." } },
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

  return { STAGES, CRONO, SLIDES, connect };
})();
