/**
 * SpeechProvider: a única coisa que o resto do app sabe sobre voz.
 * Para trocar por Whisper (ou outro), basta escrever outro provider com a mesma forma.
 *
 * @typedef {Object} SpeechProvider
 * @property {boolean} supported
 * @property {(h: { onInterim:(t:string)=>void, onFinal:(t:string)=>void, onEnd:()=>void, onError:(code:'not-allowed'|'no-speech'|'unsupported'|'network'|'other')=>void }) => void} start
 * @property {() => void} stop
 */

/** Web Speech API (Chrome/Edge/Android e Safari). Nada é gravado: o texto fica só na tela. */
export function createWebSpeechProvider(lang = 'pt-BR') {
  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  let rec = null;
  return {
    supported: !!SR,
    start(h) {
      if (!SR) { h.onError('unsupported'); h.onEnd(); return; }
      rec = new SR();
      rec.lang = lang; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      let finalText = ''; let ended = false;
      rec.onresult = (e) => {
        let interim = '';
        for (let i = 0; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
        }
        h.onInterim((finalText + ' ' + interim).trim());
      };
      rec.onerror = (e) => {
        const c = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'not-allowed'
          : e.error === 'no-speech' || e.error === 'aborted' ? 'no-speech' : e.error === 'network' ? 'network' : 'other';
        h.onError(c);
      };
      rec.onend = () => { if (ended) return; ended = true; if (finalText.trim()) h.onFinal(finalText.trim()); h.onEnd(); };
      try { rec.start(); } catch { ended = true; h.onError('other'); h.onEnd(); }
    },
    stop() { try { rec && rec.stop(); } catch { /* já parou */ } },
  };
}
