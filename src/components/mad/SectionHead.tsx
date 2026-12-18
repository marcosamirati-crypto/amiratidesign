/**
 * Abertura de seção tipográfica: uma linha de legendas pequenas (número, nome, nota) e a palavra da seção
 * em tamanho gigante, ocupando a largura toda. A palavra sobe de trás de uma máscara quando entra na tela.
 * `fit` é a largura da palavra em "em" (medida na fonte), para o tamanho preencher a linha.
 */
export default function SectionHead({
  n,
  word,
  fit,
  note,
}: {
  n: string;
  word: string;
  fit: number;
  note?: string;
}) {
  return (
    <header className="sh">
      <div className="sh-caps">
        <span>{n}</span>
        <span>/ {word}</span>
        <span className="sh-note">{note ?? "mad · design for people"}</span>
      </div>
      <h2 className="sh-word" style={{ "--fit": fit } as React.CSSProperties}>
        <span>{word}</span>
      </h2>
    </header>
  );
}
