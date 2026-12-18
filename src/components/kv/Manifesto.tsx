import Scrub from "./Scrub";

// Manifesto curto: quatro linhas. Cada palavra acende conforme a rolagem.
const LINES = ["design nunca foi sobre", "logo, cor ou fonte.", "é sobre gente.", "mad for people."];
const STRONG = new Set(["gente.", "people."]);

export default function Manifesto() {
  const total = LINES.join(" ").split(" ").length;
  let i = 0;
  return (
    <Scrub id="manifesto" label="Manifesto" height="200svh" className="kv-manifesto" dark>
      <div className="container-x">
        <p className="kv-kicker">/ manifesto</p>
        <p className="kv-words" style={{ "--n": total } as React.CSSProperties}>
          {LINES.map((line) => (
            <span key={line} className="kv-line">
              {line.split(" ").map((w) => {
                const k = i++;
                return (
                  <span key={k} style={{ "--i": k } as React.CSSProperties} className={STRONG.has(w) ? "kv-w kv-strong" : "kv-w"}>
                    {w}{" "}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
      </div>
    </Scrub>
  );
}
