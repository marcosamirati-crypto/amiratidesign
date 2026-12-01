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

## Sinais da comunidade (`/falelibras/comunidade`)

Onde o tradutor ainda soletra, qualquer pessoa pode ensinar o sinal. Quem conduz é o **aprendiz**, um agente (Claude)
faminto e implicante com Libras: pergunta configuração de mão, local, movimento, orientação da palma, número de mãos,
expressão não manual, de onde vem o sinal (a analogia) e a variante regional. Soletração não vale como resposta.

1. A pessoa conversa com o aprendiz e vê uma prévia aproximada nas mãos 3D.
2. Ao publicar, o aprendiz relê a conversa, monta a ficha e dá um **parecer público** (concorda, tem dúvidas ou discorda).
3. Qualquer pessoa concorda ou discorda. O voto pesa pelo perfil declarado: pessoa surda 3, intérprete 2, outras 1.
4. Níveis: **nova** (sem votos) → **sugerida** (alguém concordou) → **conferida pela comunidade** (6 pontos, ao menos uma pessoa
   surda ou intérprete, pouca discordância) ou **contestada**. Regra em `src/lib/falelibras/nivel.ts`.
5. O tradutor usa a melhor sugestão **sugerida** ou **conferida** de cada palavra no lugar da soletração.
   Uma **conferida** passa na frente até de um sinal do dicionário.

| Onde | O que é |
| --- | --- |
| `src/comunidade.*` | a página (lista, votos, entrevista) |
| `../src/lib/falelibras/agent.ts` | o aprendiz: personalidade, entrevista e parecer |
| `../src/lib/falelibras/store.ts` | Supabase (ou memória temporária em desenvolvimento) |
| `../src/app/api/falelibras/*` | `agente`, `sugestoes`, `votos` |
| `../supabase/migrations/0006_falelibras_comunidade.sql` | tabelas e funções |

**Moderação:** para tirar uma sugestão do ar, mude `status` para `oculta` na tabela `libras_sugestoes` (Supabase → Table editor).
Sem login, os perfis são autodeclarados e um voto por aparelho é o melhor que dá: dá para burlar trocando de navegador.
