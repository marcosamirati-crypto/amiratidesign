// Base Future · roteiro completo. Cada slide: st (etapa/cor), k (layout), conteúdo, m (versão curta no celular),
// buzz (celular treme ao chegar), poll (interação no celular). Passos de revelação: o avançar revela item por item.
(function () {
  const S = [];
  const add = (o) => S.push(o);
  const q = (t, s) => ({ t, s: s || "" });

  /* ───────────── ABERTURA · William ───────────── */
  add({ st: "abertura", k: "capa", kick: "Base Educação apresenta", t: "Previsões\npara 2027", sub: "05.12.2026 · Fortaleza", m: q("Bem-vindo(a) ao Base Future", "A palestra já vai começar. Deixe este celular por perto: ele vai participar.") });
  add({ st: "abertura", k: "video", t: "Vídeo de abertura", vid: "abertura", m: q("Olhe para o telão.", "O vídeo de abertura está começando.") });
  add({ st: "abertura", k: "capa", kick: "Base Future · 05.12.2026", t: "Previsões\npara 2027", sub: "O futuro não é uma previsão. É uma construção.", buzz: true, m: q("Previsões para 2027", "O futuro não é uma previsão. É uma construção.") });
  add({ st: "abertura", k: "palavra", t: "Abstratismo", m: q("Abstratismo", "Guarde esta palavra.") });
  add({ st: "abertura", k: "frase", t: "Até você se tornar consciente, o inconsciente irá dirigir a sua vida. E isso você vai chamar de destino.", by: "Carl Gustav Jung", m: q("“E isso você vai chamar de destino.”", "Carl Gustav Jung") });
  add({ st: "abertura", k: "palavra", t: "A promessa", m: q("A promessa", "") });
  add({ st: "abertura", k: "titulo", kick: "A promessa é que você saia daqui", t: "com ambição\nrenovada…", m: q("Ambição renovada.", "A promessa é que você saia daqui com ela.") });
  add({ st: "abertura", k: "duo", a: "E a convicção de que a vida pode às vezes até ser curta…", b: "…mas nunca\npequena.", buzz: true, m: q("Nunca pequena.", "A vida pode até ser curta.") });
  add({ st: "abertura", k: "titulo", kick: "Bom encontro com ELE(A)!", t: "2027\ncomeça agora!", sub: "O seu “EU” do futuro está feliz por você estar aqui!", buzz: true, m: q("2027 começa agora!", "O seu “EU” do futuro está feliz por você estar aqui.") });

  /* ───────────── A BASE DA NOVA ERA ───────────── */
  add({ st: "abertura", k: "divisor", num: "I", t: "A Base da nova era", sub: "3 gerações de clínicas.", m: q("A Base da nova era", "3 gerações de clínicas.") });
  add({ st: "abertura", k: "geracao", n: "1", t: "Clínicas tricô no galão.", m: q("Geração 1", "Clínicas tricô no galão.") });
  add({ st: "abertura", k: "geracao", n: "2", t: "Clínicas modernas, tecnológicas, bonitas, arquitetura impecável!", m: q("Geração 2", "Modernas, tecnológicas, bonitas.") });
  add({ st: "abertura", k: "geracao", n: "3", t: "Clínicas modernas, tecnológicas, bonitas, arquitetura impecável!", twist: "Só que…", m: q("Geração 3", "Só que…") });
  add({ st: "abertura", k: "lista", kick: "Só que…", t: "vendem.", all: true, items: ["Geram caixa", "Geram emprego (dignidade)", "Pagam impostos", "Geram bom relacionamento com fornecedores", "Geram comunidade"], foot: "Fazem desta nação um lugar melhor!", m: q("Só que… vendem.", "Geram caixa, emprego, impostos e comunidade.") });
  add({ st: "abertura", k: "titulo", kick: "O ÚNICO caminho que te mantém no jogo a partir de 2027 é…", t: "Masterizar seu\nconhecimento\nsobre negócios.", buzz: true, m: q("Masterizar negócios.", "O único caminho que te mantém no jogo a partir de 2027.") });
  add({ st: "abertura", k: "matriz", kick: "Matriz do", t: "Técnico × Empresário", quad: false, live: true, qr: true, poll: "matriz", m: q("Onde você está na matriz?", "Dê uma nota de 1 a 10 para você como técnico e como empresário. Seu ponto aparece no telão.") });
  add({ st: "abertura", k: "matriz", kick: "Matriz do", t: "Técnico × Empresário", quad: true, live: true, poll: "matriz", m: q("Os 4 quadrantes", "Parasita · Base nova era · Zona de morte · Hospedeiro") });
  const perfis = [
    ["Parasita", "Empresário", ["Visa somente lucro.", "Vende a todo custo.", "Não sabe diferenciar o bom do ruim."], ["Acumula processos.", "Depende da sorte de uma pessoa tocar a clínica por ele.", "Turnover.", "Desqualifica a classe!", "Abre uma franquia sem saber operar."]],
    ["Hospedeiro", "Técnico", ["Visa excelência excessiva.", "Avesso ao risco.", "Ridiculariza quem posta vídeos nas redes (vergonha alheia)."], ["Paralisia.", "É bom! Mas não vende, ou vende barato.", "Na busca do próximo curso técnico…", "Centralizador e não sai da cadeira.", "Ou pior: trabalha para um parasita dono de clínica que paga mal."]],
    ["Zona de morte", "Neném", ["Sempre lamentando.", "Sem perspectiva.", "Trabalha para pagar o mínimo das contas, e olha lá.", "Age sem forças para nada."], ["Se escoram nas relações mais próximas.", "Trocariam facilmente de profissão, até para ganhar menos e trabalhar menos.", "São mornos.", "É o destino… Tá ruim, mas a vida é assim mesmo.", "Soltam aquela famosa frase: “a HOF já foi boa… melhor deixar pra lá.”"]],
  ];
  perfis.forEach(([nome, tipo, c, e]) => add({ st: "abertura", k: "perfil", nome, tipo, comp: c, efe: e, m: q(nome, tipo + ". Você conhece alguém assim?") }));
  add({ st: "abertura", k: "matriz", kick: "Desenvolvimento ambidestro", t: "Basers da nova era", quad: true, hi: 1, live: true, nolive: true, img: false, poll: "matriz", buzz: true, m: q("Basers da nova era", "Técnico alto. Empresário alto. É para lá que vamos.") });

  /* ───────────── ILÍKIA · Alex Moreira ───────────── */
  add({ st: "ilikia", k: "palestrante", kick: "Ilíkia", nome: "Alex Moreira", cargo: "Fundador", img: ["gsrhl", "m"], m: q("Alex Moreira", "Fundador da Ilíkia") });
  // Páginas 27 a 59 da apresentação original do Alex (Google Slides do William), exportadas em 1920×1080.
  // Ficam idênticas ao original para o palestrante reconhecer cada tela e lembrar do texto. pg = número da página no original.
  const ref = (pg, t, s, o) => add(Object.assign({ st: "ilikia", k: "ref", pg, m: q(t, s) }, o || {}));
  ref(27, "Estética 2027", "O mercado, a economia e a sua estratégia.");
  ref(28, "Quatro perguntas para planejar 2027", "Mercado · Economia · Paciente · Prática");
  ref(29, "01 · Onde o mercado está", "Um mercado grande, que continua crescendo em volume.");
  ref(30, "≈ R$ 5,8 bi", "é o mercado de injetáveis no Brasil por ano, a preço de custo.");
  ref(31, "Fios: +62% ao ano", "O segmento que mais cresce.");
  ref(32, "Mais procedimentos, preço médio menor", "Competir só por preço fica cada vez mais difícil.");
  ref(33, "Brasil: 3º maior mercado de beleza do mundo", "Atrás só de EUA e China.");
  ref(34, "Nunca houve tantos profissionais", "Técnica virou o mínimo para jogar.");
  ref(35, "A virada", "Gestão, marca e posicionamento fazem você ganhar.", { buzz: true });
  ref(36, "02 · O que esperar da economia em 2027", "Juros, inflação, renda e o clima depois da eleição.");
  ref(37, "Paciente empregada, crédito caro", "Selic 13,75% · desemprego 5,1%");
  ref(38, "Juro real perto de 8% ao ano", "Toda decisão de investimento precisa render mais que isso.");
  ref(39, "Empresário cauteloso; paciente, por enquanto, não.", "");
  ref(40, "3 cenários para 2027", "Planeje para o cenário base, prepare-se para o pessimista.");
  ref(41, "Quatro efeitos práticos em 2027", "Crédito caro · paciente cuidadosa · custos sobem · reforma tributária");
  ref(42, "03 · Para onde a paciente vai", "");
  ref(43, "A paciente de amanhã já está na sua agenda", "Natural · regeneração · prevenção · pós-GLP-1 · corpo · informada");
  ref(44, "94% satisfeitas", "Quem experimenta, gosta e tende a voltar.");
  ref(45, "8 movimentos que estão redesenhando a beleza", "Longevidade, sob medida, wellness, evidência…");
  ref(46, "Paciente que volta sustenta a clínica.", "O que os mercados mais maduros já aprenderam.");
  ref(47, "55% já usam IA para saúde", "Dado de paciente não vai para IA aberta.");
  ref(48, "Conte quem você é.", "O impacto que você gera precisa ser contado.");
  ref(49, "04 · O que fazer na prática", "");
  ref(50, "2× faturamento = 4× lucro", "Com o mesmo custo fixo.", { buzz: true });
  ref(51, "Para quem você é a melhor escolha?", "Quem chega pelo preço sai pelo preço.");
  ref(52, "Preço mínimo ≈ R$ 1.250", "Abaixo disso, você paga para trabalhar.");
  ref(53, "Planos, não seringas.", "5 vezes mais com a mesma paciente.");
  ref(54, "Três potes e três números", "PJ · pró-labore · reserva");
  ref(55, "A escada de crescimento para 2027", "Agenda → ticket → estrutura → gente → investimento");
  ref(56, "5 lições", "CPF é CPF. CNPJ é CNPJ.");
  ref(57, "O que eu vejo em quem cresce de verdade", "Olha os números toda semana. Decide rápido, corrige rápido.");
  ref(58, "7 ações para segunda-feira", "Escolha uma esta semana.");
  ref(59, "Seu ano mais bem gerido.", "Obrigado, Alex!", { buzz: true });

  /* ───────────── COMPORTAMENTO DE CONSUMO · William ───────────── */
  add({ st: "consumo", k: "palestrante", kick: "Base Educação apresenta", nome: "William Bermejo", cargo: "Fundador · Base Educação", m: q("William Bermejo", "Fundador da Base Educação") });
  add({ st: "consumo", k: "capa2", kick: "Previsões de 2027", t: "Movimento de\ncomportamento\nde consumo", m: q("Comportamento de consumo 2027", "") });
  add({ st: "consumo", k: "numero", kick: "Acesso a", t: "sistemas de gestão e CRM", n: 200, pre: "+", suf: "", dec: 0, m: q("+200 sistemas", "de gestão e CRM analisados.") });
  add({ st: "consumo", k: "cards", kick: "Avaliamos", t: "Dois lados da mesma clínica", cols: 2, big: true, cards: [["01", "Comportamento dos nossos alunos", ""], ["02", "Comportamento dos clientes finais", ""]], m: q("Avaliamos", "Alunos e clientes finais.") });
  add({ st: "consumo", k: "titulo", kick: "Identificamos", t: "Movimentos de consumo\ndiferentes por faixa de idade.", sub: "Em massa!", buzz: true, m: q("Identificamos", "Consumo diferente por faixa de idade. Em massa!") });
  add({ st: "consumo", k: "faixas", kick: "Idade", t: "Evolução do consumo por faixa etária", only: 0, m: q("20 a 35 anos", "Entrada · Preventivo") });
  add({ st: "consumo", k: "faixas", kick: "Idade", t: "Evolução do consumo por faixa etária", only: 1, m: q("35 a 45 anos", "Expansão · Sustentação") });
  add({ st: "consumo", k: "faixas", kick: "Idade", t: "Evolução do consumo por faixa etária", only: 2, m: q("45+", "Avanço · Intervenções") });
  add({ st: "consumo", k: "faixas", kick: "Idade", t: "Evolução do consumo por faixa etária", poll: "faixa", opts: ["20 a 35", "35 a 45", "45+"], m: q("Qual a faixa da maioria das suas pacientes?", "Toque e responda.") });
  add({ st: "consumo", k: "palavra", t: "Erros comuns", sub: "identificados com nossos alunos", m: q("Erros comuns", "Conte quantos você já cometeu.") });
  add({ st: "consumo", k: "erros", all: true, kick: "Erros comuns identificados com nossos alunos", t: "O erro e o impacto na clínica", rows: [["Especialização desalinhada com a demanda", "Desenvolvem competências para procedimentos que sua base de pacientes pouco consome."], ["Inversão da ordem de crescimento", "Especializam-se primeiro para depois tentar encontrar o público, sem validar a demanda."], ["Cardápio incompatível com o público", "Oferecem procedimentos que não correspondem ao momento de consumo dos pacientes."], ["Desperdício de capital", "Investem em especializações, equipamentos e estruturas com baixa utilização."], ["Posicionamento desconectado", "Comunicam um serviço para um perfil de paciente que ainda não conseguem atrair."], ["Descontinuidade da jornada", "Buscam novos pacientes sem desenvolver o potencial da base atual."], ["Ilusão de crescimento pelo ticket médio", "Acreditam que procedimentos mais caros necessariamente significam faturar mais."]], poll: "erros", m: q("Quantos destes 7 erros você já cometeu?", "Responda com sinceridade. Só o total aparece.") });
  add({ st: "consumo", k: "palavra", t: "E o que fazer?", buzz: true, m: q("E o que fazer?", "") });
  add({ st: "consumo", k: "decisoes", all: true, kick: "Plano de ação 2027", t: "5 decisões que você precisa tomar.", items: [["Quem eu quero atender?", "Definição de público."], ["O que eu quero vender?", "Definição de cardápio."], ["O que eu preciso aprender?", "Direcionamento educacional."], ["Onde eu preciso investir?", "Alocação de capital."], ["Como vou atrair esse público?", "Marketing e canais de aquisição."]], m: q("5 decisões para 2027", "Público · cardápio · aprendizado · investimento · aquisição") });

  /* ───────────── INTERVALO ───────────── */
  add({ st: "intervalo", k: "palavra", t: "Almoço + conexões", sub: "Voltamos às 14h30", crono: 3, m: q("Almoço + conexões", "Voltamos às 14h30.") });

  /* ───────────── DINÂMICA ───────────── */
  add({ st: "dinamica", k: "palavra", t: "Dinâmica", buzz: true, m: q("Dinâmica!", "") });
  add({ st: "dinamica", k: "titulo", kick: "E se…", t: "Eu fosse você.", m: q("E se… eu fosse você?", "") });

  /* ───────────── JORNADA DO PACIENTE ───────────── */
  add({ st: "jornada", k: "palestrante", kick: "Base Educação apresenta", nome: "Jornada do\npaciente 2027", cargo: "William Bermejo", m: q("Jornada do paciente 2027", "") });
  add({ st: "jornada", k: "versus", a: "Clínicas do modo antigo", b: "Clínicas que performam a partir de 2027", m: q("Modo antigo × quem performa", "De que lado você está?") });
  add({ st: "jornada", k: "palavra", t: "Modo antigo", sub: "Clínicas", m: q("Modo antigo", "") });
  add({ st: "jornada", k: "jornada1", kick: "Modo antigo", t: "Jornada atual", m: q("Jornada atual", "Tudo depende do doutor e da recepcionista.") });
  add({ st: "jornada", k: "palavra", t: "Performam", sub: "Clínicas que", m: q("Clínicas que performam", "") });
  add({ st: "jornada", k: "jornada2", all: true, kick: "Clínicas que performam", t: "Jornada do paciente", m: q("Jornada do paciente", "Canais → listas → SDR → closer → planejamento → C1 → E2") });
  add({ st: "jornada", k: "lista", all: true, kick: "O que olhar em 2027", t: "E o principal!!!", items: ["Desenvolver o seu olhar e habilidade comercial", "Desenvolver habilidade de negócios"], m: q("O que olhar em 2027", "Olhar comercial e habilidade de negócios.") });
  add({ st: "jornada", k: "titulo", kick: "Lembrar que…", t: "Tudo começa por\nmarketing e canais\nde aquisição!", buzz: true, m: q("Tudo começa por marketing.", "E canais de aquisição.") });
  add({ st: "jornada", k: "video", t: "Vídeo", vid: "jornada", m: q("Olhe para o telão.", "") });
  add({ st: "jornada", k: "titulo", kick: "Você vai decidir diferente", t: "Se algo não muda,\nnada muda.", buzz: true, m: q("Se algo não muda, nada muda.", "") });

  /* ───────────── PITCH ───────────── */
  add({ st: "pitch", k: "oferta", buzz: true, m: q("R$ 4.990", "Garanta sua vaga com R$ 1.000. Bônus exclusivo para as 10 primeiras.") });
  add({ st: "pitch", k: "qr2", m: q("Garanta sua vaga com R$ 1.000", "Aponte a câmera para o QR no telão.") });
  add({ st: "intervalo", k: "palavra", t: "Voltamos já.", sub: "Coffee break · 17h30 Galderma", crono: 7, m: q("Coffee break", "Voltamos às 17h30.") });

  /* ───────────── GALDERMA ───────────── */
  add({ st: "galderma", k: "palestrante", kick: "Base Educação apresenta", nome: "Galderma", cargo: "Diego Duarte · Gerente Nacional de Desenvolvimento de Negócios", m: q("Galderma", "Diego Duarte") });
  add({ st: "galderma", k: "palavra", t: "2027 já começou.", sub: "Apresentação Galderma", m: q("Galderma · 2027 já começou.", "") });
  add({ st: "intervalo", k: "palavra", t: "Obrigado.", sub: "Base Educação · Base Future 2026", crono: 9, m: q("Obrigado!", "Foi um prazer ter você no Base Future.") });

  window.BF_DECK = S;
})();
