// Portfólio de fotografia (/fotografia). Fotos de uma câmera compacta que imprime a data em amarelo no canto.
// Os arquivos em public/fotografia saíram dos originais DSCF do Drive: data removida, ampliadas 2× e tratadas.
// Cada foto existe em três larguras de lado maior: 960, 1920 e 3200 (`/fotografia/<id>-<tamanho>.webp`).

export type Foto = {
  id: string; // número do arquivo original (DSCF0501 → "0501")
  title: string;
  alt: string;
  date: string; // "AAAA/MM/DD", como a câmera imprime
  time?: string; // "HH:MM:SS"
  w: number;
  h: number;
  color: string; // cor média, pinta o fundo enquanto a foto carrega
};

const f = (id: string, title: string, alt: string, date: string, time: string | undefined, w: number, h: number, color: string): Foto => ({
  id, title, alt, date, time, w, h, color,
});

export const fotos = {
  "0501": f("0501", "O navio", "Mar verde e céu de nuvens grandes; no horizonte, um navio encalhado e enferrujado", "2026/07/22", "08:49:09", 3840, 2160, "#7c7e76"),
  "0366": f("0366", "Bola alta", "Em preto e branco, quatro rapazes jogam bola na areia sob galhos de casuarina", "2026/07/17", "13:47:04", 2160, 3840, "#8e8478"),
  "0373": f("0373", "O pescador", "Em preto e branco, um pescador de roupa de mergulho sai do mar com o arpão e um peixe grande", "2026/07/17", "12:44:27", 2160, 3840, "#827a6f"),
  "0360": f("0360", "Entre as pedras", "Rapazes jogam futebol na praia, vistos de trás de pedras grandes, com o quebra-mar ao fundo", "2026/07/17", "13:44:26", 3840, 2160, "#887d66"),
  "0558": f("0558", "Capoeira I", "Dois homens fazem estrela na beira d'água, com o navio encalhado no horizonte", "2025/01/02", "14:19:16", 2158, 3836, "#847e6f"),
  "0585": f("0585", "Casuarina", "Galhos de casuarina pendem sobre a praia vazia; à direita, tendas coloridas", "2025/01/04", "14:40:12", 2158, 3836, "#8a8271"),
  "0570": f("0570", "Capoeira II", "Duas mulheres jogam capoeira na areia molhada, contra o sol da tarde", "2025/01/02", "14:29:36", 2160, 3840, "#8d816c"),
  "0529": f("0529", "A dois", "Um casal sentado na areia, de costas, olhando o sol se pôr no mar", "2026/07/24", "17:36:42", 3840, 2160, "#867b68"),
  "0574": f("0574", "Fortaleza, CE", "Popa de um barco velho na areia com as letras FORTALEZA CE; ao fundo, a ponte e banhistas", "2025/01/02", "14:33:32", 3840, 2160, "#937c62"),
  "0693": f("0693", "O salto", "Um menino salta do quebra-mar para o mar verde, com a praia e os prédios ao fundo", "2026/09/13", "10:32:54", 2160, 3840, "#807a5c"),
  "0687": f("0687", "Pilares", "Os pilares de um píer abandonado sobre o mar verde e um homem de pé na estrutura", "2026/09/13", "10:26:39", 2160, 3840, "#727f7b"),
  "0637": f("0637", "Três tendas", "Três tendas de pano, cinza, azul e amarela, na areia de manhã cedo, com o navio ao fundo", "2026/09/11", "05:58:56", 3840, 2160, "#847e72"),
  "0063": f("0063", "O leque", "Um leque de arco-íris se abre na frente de um telão durante um jogo", "2025/06/05", "17:12:09", 3840, 2160, "#6d6c50"),
  "0067": f("0067", "Fim do jogo", "O sol se põe atrás da multidão diante do telão", "2025/06/05", "17:22:40", 3840, 2160, "#84785e"),
  "0711": f("0711", "Riso", "Retrato de uma mulher rindo, de regata rosa, diante de árvores e uma cerca", "2026/09/20", "16:50:29", 2160, 3840, "#726557"),
  "0707": f("0707", "O balcão", "Uma mulher de boné atende no balcão de uma barraca sob lona vermelha; no espelho, o fotógrafo", "2026/09/20", "16:48:44", 3840, 1954, "#8e5c50"),
  "0709": f("0709", "Debaixo da lona", "A praia cheia no fim da tarde, vista de baixo de uma lona, com o quebra-mar à esquerda", "2026/09/20", "16:49:38", 3840, 2160, "#837363"),
  "0717": f("0717", "Domingo", "Multidão na areia e nas pedras do quebra-mar sob a luz dourada", "2026/09/20", "17:00:16", 3840, 2160, "#9c8b81"),
  "0721": f("0721", "A prancha", "Uma prancha verde grafitada apoiada numa árvore; atrás, a praia ao entardecer", "2026/09/20", "17:15:36", 1954, 3840, "#6d5c4f"),
  "0649": f("0649", "Vira-lata", "Um cachorro preto e caramelo cheira a areia lisa de manhã, com o calçadão ao fundo", "2026/09/11", "06:02:47", 2160, 3840, "#887c6b"),
  "0361": f("0361", "Contra a luz", "Silhuetas jogando bola na praia, entre pedras escuras, com o navio no horizonte", "2026/07/17", "13:44:36", 3840, 2160, "#716c61"),
  "0381": f("0381", "A cerca", "Uma cerca de arame com postes grafitados no quebra-mar, sob um céu carregado", "2026/07/17", "13:12:27", 3840, 2160, "#5d605c"),
  "0696": f("0696", "Outras pessoas pensam", "Na cerca de arame, um cartaz diz: OUTRAS PESSOAS PENSAM", "2026/09/13", "11:25:10", 3840, 2160, "#8b8c83"),
  "0135": f("0135", "Remada", "Visto do alto, um surfista rema sozinho no mar verde", "2025/06/07", "05:48:14", 3840, 2160, "#707973"),
  "0015": f("0015", "Amanhecer", "A areia, a espuma e um céu de nuvens claras logo depois do amanhecer", "2025/06/05", "05:58:44", 2160, 3840, "#717773"),
  "0119": f("0119", "O arco", "Em preto e branco, um homem de costas sob um arco olha o mar e o píer", "2025/06/07", undefined, 2160, 3840, "#615d56"),
  "0020": f("0020", "Dois cachorros", "Dois cachorros farejam a areia perto das pedras; ao fundo, guarda-sóis fechados e o mar", "2025/06/05", "06:00:19", 3840, 2160, "#6f7168"),
  "0112": f("0112", "Manhã no píer", "Um homem de chapéu de folhas no píer, com o mar cinza e a ponte velha ao fundo", "2025/06/07", "05:38:13", 3840, 2160, "#60625d"),
  "0661": f("0661", "Mar aberto", "Um nadador sozinho no mar verde, com um navio parado no horizonte", "2026/09/13", "10:11:52", 3840, 2160, "#7d8a80"),
  "0524": f("0524", "Hora dourada", "A praia vazia na luz dourada, com o navio encalhado no horizonte", "2026/07/24", "16:44:35", 3840, 2160, "#8b8473"),
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof fotos;

/**
 * A sequência da página, em "lâminas" como num livro de fotografia.
 * full: foto sangrada de ponta a ponta · wide: paisagem com margem · pair/trio: lado a lado ·
 * offset: uma foto deslocada para um lado, com respiro do outro.
 */
export type Lamina =
  | { kind: "full"; id: FotoId }
  | { kind: "wide"; id: FotoId }
  | { kind: "offset"; id: FotoId; side: "left" | "right" }
  | { kind: "pair"; ids: [FotoId, FotoId]; tone?: boolean }
  | { kind: "trio"; ids: [FotoId, FotoId, FotoId] };

export const sequencia: Lamina[] = [
  { kind: "full", id: "0501" },
  { kind: "pair", ids: ["0366", "0373"], tone: true },
  { kind: "wide", id: "0360" },
  { kind: "trio", ids: ["0558", "0585", "0570"] },
  { kind: "full", id: "0529" },
  { kind: "offset", id: "0574", side: "right" },
  { kind: "pair", ids: ["0693", "0687"], tone: true },
  { kind: "wide", id: "0637" },
  { kind: "pair", ids: ["0063", "0067"] },
  { kind: "offset", id: "0711", side: "left" },
  { kind: "wide", id: "0707" },
  { kind: "full", id: "0709" },
  { kind: "offset", id: "0717", side: "right" },
  { kind: "pair", ids: ["0721", "0649"], tone: true },
  { kind: "full", id: "0361" },
  { kind: "pair", ids: ["0381", "0696"] },
  { kind: "offset", id: "0135", side: "left" },
  { kind: "pair", ids: ["0015", "0119"], tone: true },
  { kind: "pair", ids: ["0020", "0112"] },
  { kind: "wide", id: "0661" },
  { kind: "full", id: "0524" },
];

/** Ordem de leitura (a mesma das lâminas), usada pela visualização em tela cheia. */
export const ordem: FotoId[] = sequencia.flatMap((l) => ("id" in l ? [l.id] : l.ids));

export const intro = {
  title: "Fotografia",
  line: "Fortaleza, 2025 — 2026. Uma câmera pequena que carimba a data em amarelo no canto. Tirei o carimbo; o momento ficou.",
};
