import Scrub from "./Scrub";

// A narração do vídeo all type da MAD. Cada palavra acende conforme a rolagem.
const TEXT =
  "meu nome é marcos amirati. sou designer. e sim, eu sou meio mad: maluco por pessoas. porque design, pra mim, nunca foi sobre logo, cor ou fonte. é sobre gente. quem olha, quem usa, quem sente. por isso a mad é design for people.";
const STRONG = new Set(["mad:", "gente.", "people."]);

export default function Manifesto() {
  const words = TEXT.split(" ");
  return (
    <Scrub id="manifesto" label="Manifesto" height="260svh" className="kv-manifesto" dark>
      <div className="container-x">
        <p className="kv-kicker">/ manifesto mad</p>
        <p className="kv-words" style={{ "--n": words.length } as React.CSSProperties}>
          {words.map((w, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties} className={STRONG.has(w) ? "kv-strong" : undefined}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </Scrub>
  );
}
