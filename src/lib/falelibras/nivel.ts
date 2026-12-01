// Nível de confiança de um sinal sugerido pelo público. Regra única, usada pela API e pelos testes.
// Peso do voto pelo perfil declarado (sem login, então é autodeclarado): pessoa surda 3, intérprete 2, outras 1.
// O parecer do agente pesa pouco de propósito: quem decide é a comunidade.

export type Contagem = {
  concordo: number; discordo: number;
  concordo_surdas: number; discordo_surdas: number;
  concordo_interpretes: number; discordo_interpretes: number;
};
export type Nivel = "nova" | "sugerida" | "conferida" | "contestada";

export function pontos(c: Contagem, veredito?: string | null) {
  const outrosA = c.concordo - c.concordo_surdas - c.concordo_interpretes;
  const outrosD = c.discordo - c.discordo_surdas - c.discordo_interpretes;
  let pos = 3 * c.concordo_surdas + 2 * c.concordo_interpretes + outrosA;
  let neg = 3 * c.discordo_surdas + 2 * c.discordo_interpretes + outrosD;
  if (veredito === "concordo") pos += 1;
  if (veredito === "discordo") neg += 1;
  return { pos, neg };
}

export function nivel(c: Contagem, veredito?: string | null): Nivel {
  const { pos, neg } = pontos(c, veredito);
  const humanos = c.concordo + c.discordo;
  if (humanos === 0) return "nova";
  if (neg >= 3 && neg > pos * 0.5) return "contestada";
  if (pos >= 6 && c.concordo_surdas + c.concordo_interpretes >= 1 && neg <= pos * 0.25) return "conferida";
  if (c.concordo >= 1 && pos > neg) return "sugerida";
  return "nova";
}

/** Só entra no tradutor o que pelo menos uma outra pessoa confirmou e ninguém derrubou. */
export const usavel = (n: Nivel) => n === "sugerida" || n === "conferida";
