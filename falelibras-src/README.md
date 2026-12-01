# Fale Libras (`/falelibras`)

A pessoa fala (ou digita) em português e dois bracinhos 3D mostram como se diz em Libras.
App estático gerado aqui e publicado em `public/falelibras` (mesmo esquema do `/zito`).

```bash
cd falelibras-src
npm install
npm test        # 20 frases + regras do glosador (node --test)
npm run build   # gera ../public/falelibras (página, revisão e sinais.json)
```

| Arquivo | O que é |
| --- | --- |
| `src/hand.js` | rig procedural da mão, configurações de mão (`SHAPES`), mola criticamente amortecida, carregador de mão GLB |
| `src/moves.js` | movimentos dos sinais: funções de t∈[0,1] somadas à pose do punho |
| `src/stage.js` | cena three.js, poses (repouso, ouvindo, sinalizando, entrada), sequenciador, tons de pele |
| `src/gloss.js` | português → glosa de Libras → fila de sinais (puro, testável) |
| `src/speech.js` | `SpeechProvider` (Web Speech API hoje; troque por Whisper com a mesma interface) |
| `src/main.js`, `src/index.html`, `src/app.css` | a página `/falelibras` |
| `src/revisao.*` | `/falelibras/revisao`: cada letra e sinal em loop, "correto / ajustar", exporta JSON |
| `data/sinais.json` | dicionário: letras, números e sinais em passos `{shape, rx, ry, rz, move, ms}` |

**Parâmetros de URL:** `?tone=amarelo|clara|media-clara|media|media-escura|escura`, `?diga=oi` (mostra ao abrir),
`?espelho=1`, `?glb=/caminho/mao.glb`, `?still&scene=idle|listen|sign&shape=A` (quadro parado para prints).

## Regras importantes

- **Não invente sinais.** Na dúvida, soletre. Toda entrada tem `validado: false`. Entradas com `"pendente": true`
  ainda não têm forma e são soletradas até uma pessoa surda ou intérprete descrever como se faz.
- As letras são aproximações. G, H, K, P, Q, X e Z precisam de revisão.
- Nada é guardado: sem login, sem áudio, sem texto. O `localStorage` só lembra tom, velocidade, espelho e se a entrada já foi vista.

## Mão modelada (fase 2)

Exporte do Blender um GLB com uma malha ligada a 16 ossos com estes nomes (eixo Y ao longo do dedo, como no rig procedural):
`punho`, `indicador_1..3`, `medio_1..3`, `anelar_1..3`, `minimo_1..3`, `polegar_1..3`.
Teste com `?glb=/falelibras/mao.glb`. Se o arquivo faltar ou estiver sem algum osso, a mão procedural continua.
