/* ==========================================================================
   Dra. Lis Lopes — Estética Avançada (Queimados/RJ)
   Fonte única de dados da clínica, procedimentos, mapa de cuidados e FAQ.
   Para ativar o WhatsApp direto, basta preencher whatsappDigits abaixo
   no formato internacional sem símbolos (ex.: "5521999999999").
   ========================================================================== */

window.CLINIC_CONFIG = {
  name: "Dra. Lis Lopes",
  fullTitle: "Dra. Lis Lopes | Estética Avançada",
  role: "Biomédica | Esteticista · Pós em Injetáveis",
  specialty: "Harmonização Natural — Facial & Corporal",
  slogan: "Se ame. Se cuide. Se escolha.",
  city: "Queimados/RJ",
  address: "Rua Nena, nº 12, Vila do Tinguá, Queimados/RJ",
  instagramHandle: "@dra.lislopes",
  instagramUrl: "https://www.instagram.com/dra.lislopes/",
  instagramStats: {
    followers: "1.254",
    posts: "100"
  },
  // [a confirmar com a Dra. Lis Lopes] — preencher somente com o número oficial
  whatsappDigits: "",
  whatsappDisplay: "[a confirmar com a Dra. Lis Lopes]",
  hours: "[a confirmar com a Dra. Lis Lopes]",
  registry: "[registro profissional a confirmar com a Dra. Lis Lopes]",
  mapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Nena+12+Vila+do+Tingua+Queimados+RJ"
};

window.PROCEDURES = [
  {
    slug: "botox-toxina-botulinica",
    number: "01",
    category: "facial",
    categoryLabel: "Facial",
    name: "Botox / Toxina Botulínica",
    shortDesc: "Suaviza linhas de expressão preservando a leveza e a identidade do seu sorriso.",
    image: "assets/procedures-still-life.jpg",
    whatIs: "Procedimento injetável amplamente utilizado na estética avançada para relaxar de forma controlada músculos específicos da face, atenuando marcas dinâmicas causadas pela repetição das expressões.",
    whoFor: "Indicado para quem deseja suavizar linhas na testa, entre as sobrancelhas ou ao redor dos olhos, ou busca uma abordagem preventiva sem perder a naturalidade do movimento.",
    howWorks: "Após a leitura facial em repouso e em movimento, são aplicados micro-pontos precisos em planos seguros, respeitando a anatomia individual e a força muscular de cada região.",
    sessions: "Em geral, sessão única, com revisão e eventual ajuste definidos na avaliação profissional.",
    care: "Evitar deitar-se nas primeiras horas, suspender atividade física intensa no dia da aplicação, não massagear os pontos e seguir as orientações pós-atendimento entregues pela Dra. Lis.",
    duration: "O efeito percebido varia de pessoa para pessoa, costumando evoluir gradualmente nos primeiros dias e manter-se por alguns meses conforme metabolismo e hábitos.",
    whatsappTopic: "Botox / Toxina Botulínica"
  },
  {
    slug: "preenchimento-labial-e-mento",
    number: "02",
    category: "facial",
    categoryLabel: "Facial",
    name: "Preenchimento (Lábios ou Mento)",
    shortDesc: "Equilíbrio delicado de proporção, hidratação e contorno sem aparência artificial.",
    image: "assets/procedures-still-life.jpg",
    whatIs: "Técnica com ácido hialurônico destinada a devolver definição, hidratação e harmonia ao contorno labial ou à projeção do mento (queixo).",
    whoFor: "Para quem deseja valorizar o desenho natural dos lábios, melhorar a simetria ou equilibrar o perfil facial com discrição.",
    howWorks: "A partir da análise das proporções da face de frente e de perfil, o produto adequado à densidade de cada região é depositado de forma gradual e delicada.",
    sessions: "Normalmente realizado em 1 sessão, podendo haver planejamento em etapas quando o objetivo exige evolução progressiva.",
    care: "Pode ocorrer leve edema ou sensibilidade nos primeiros dias. Recomenda-se evitar calor excessivo, exposição solar direta e manipulação da área até a liberação profissional.",
    duration: "Variável conforme o produto selecionado, a área tratada e o metabolismo individual; acompanhado na avaliação de retorno.",
    whatsappTopic: "Preenchimento (Lábios ou Mento)"
  },
  {
    slug: "harmonizacao-facial",
    number: "03",
    category: "facial",
    categoryLabel: "Facial",
    name: "Harmonização Facial",
    shortDesc: "Um olhar global para o rosto inteiro, valorizando os seus traços com leveza.",
    image: "assets/hero-portrait.jpg",
    whatIs: "Conjunto personalizado de técnicas injetáveis e de cuidado de pele que busca equilíbrio entre os terços da face — nunca padronização.",
    whoFor: "Ideal para quem percebe assimetrias leves, perda de contorno ou ar cansado e quer um plano integrado, construído passo a passo.",
    howWorks: "Começa por uma escuta atenta e leitura anatômica completa. Em vez de tratar apenas uma queixa isolada, a Dra. Lis propõe prioridades respeitando tempo, conforto e naturalidade.",
    sessions: "O número de sessões depende do protocolo individual desenhado na avaliação — frequentemente dividido em etapas sutis.",
    care: "Os cuidados pós-procedimento são detalhados conforme cada técnica incluída no plano, com acompanhamento próximo após a sessão.",
    duration: "Cada etapa apresenta um tempo de resposta e manutenção distinto, esclarecido de forma transparente durante a consulta.",
    whatsappTopic: "Harmonização Facial"
  },
  {
    slug: "harmonizacao-glutea",
    number: "04",
    category: "corporal",
    categoryLabel: "Corporal",
    name: "Harmonização Glútea",
    shortDesc: "Cuidado estratégico para contorno, sustentação e qualidade da pele corporal.",
    image: "assets/body-postop.jpg",
    whatIs: "Abordagem estética corporal voltada para melhorar o contorno, a firmeza, a textura da pele e a proporção da região glútea de maneira personalizada.",
    whoFor: "Pessoas que desejam cuidar da sustentação, suavizar irregularidades ou aprimorar o desenho corporal com planejamento responsável.",
    howWorks: "Na avaliação são observados biotipo, qualidade da pele, flacidez e expectativas reais para definir a combinação adequada de bioestímulo e recursos estéticos.",
    sessions: "Definido em avaliação; protocolos corporais costumam envolver etapas programadas para resposta gradual e harmônica.",
    care: "Orientações sobre repouso relativo, hidratação, compressão (quando aplicável) e retorno às atividades físicas são passadas individualmente.",
    duration: "A evolução ocorre progressivamente conforme a resposta biológica e os cuidados contínuos mantidos em casa.",
    whatsappTopic: "Harmonização Glútea"
  },
  {
    slug: "fios-de-pdo",
    number: "05",
    category: "regenerativo",
    categoryLabel: "Regenerativo",
    name: "Fios de PDO",
    shortDesc: "Estímulo de colágeno e suporte delicado para firmeza e qualidade tecidual.",
    image: "assets/procedures-still-life.jpg",
    whatIs: "Fios absorvíveis de polidioxanona aplicados na derme ou plano subcutâneo para estimular a produção natural de colágeno e auxiliar na sustentação dos tecidos.",
    whoFor: "Indicado para quem percebe flacidez leve a moderada e busca melhorar a firmeza da pele com aspecto natural.",
    howWorks: "Realizado em consultório com preparo e anestesia local. Os fios são posicionados de forma planejada e reabsorvidos gradualmente pelo organismo enquanto o colágeno é estimulado.",
    sessions: "Em geral 1 sessão inicial, com reavaliação da resposta tecidual para definir eventual manutenção ou associação com outras técnicas.",
    care: "Evitar movimentos bruscos na face, exercícios intensos, exposição ao sol e massagens locais pelo período indicado pela Dra. Lis.",
    duration: "Os fios são gradualmente absorvidos ao longo de meses, e o estímulo de colágeno pode prolongar a percepção de firmeza conforme características individuais.",
    whatsappTopic: "Fios de PDO"
  },
  {
    slug: "bioestimulador-de-colageno",
    number: "06",
    category: "regenerativo",
    categoryLabel: "Regenerativo",
    name: "Bioestimulador de Colágeno",
    shortDesc: "Ativa a própria capacidade da pele de recuperar viço, densidade e firmeza.",
    image: "assets/procedures-still-life.jpg",
    whatIs: "Substâncias injetáveis biocompatíveis que estimulam os fibroblastos a produzir novo colágeno de forma progressiva, melhorando a espessura e firmeza da pele.",
    whoFor: "Quem busca envelhecer bem, tratar flacidez facial ou corporal e conquistar uma melhora gradual que ninguém percebe como 'artifício'.",
    howWorks: "Aplicado em planos específicos após mapeamento da pele. Não é um preenchedor imediato: seu papel é despertar a regeneração interna ao longo das semanas.",
    sessions: "Protocolos costumam variar entre sessões espaçadas, definidas de acordo com idade, qualidade cutânea e objetivo.",
    care: "Seguir rigorosamente as recomendações de massagem (quando orientada para o ativo específico), hidratação e fotoproteção diária.",
    duration: "A resposta é construída progressivamente ao longo dos meses, com planos de manutenção discutidos nas consultas de acompanhamento.",
    whatsappTopic: "Bioestimulador de Colágeno"
  },
  {
    slug: "microagulhamento",
    number: "07",
    category: "regenerativo",
    categoryLabel: "Regenerativo",
    name: "Microagulhamento",
    shortDesc: "Renovação refinada da textura, poros, viço e marcas superficiais da pele.",
    image: "assets/about-consultation.jpg",
    whatIs: "Técnica de indução percutânea de colágeno que cria microcanais controlados na pele, estimulando renovação celular e potencializando a absorção de ativos estéreis.",
    whoFor: "Indicado para quem deseja suavizar poros dilatados, marcas de acne, linhas finas, textura irregular ou devolver luminosidade à pele.",
    howWorks: "Com higienização rigorosa e anestésico tópico, realiza-se a passagem controlada do dispositivo e aplicação de séruns adequados à necessidade da pele.",
    sessions: "Normalmente planejado em sequência de sessões com intervalo de recuperação cutânea definido na avaliação.",
    care: "Proteção solar rigorosa, uso de hidratantes suaves, evitar maquiagem e ácidos nos primeiros dias conforme protocolo orientado.",
    duration: "A melhora da textura e do viço é cumulativa ao longo das sessões e mantida com rotina domiciliar consistente.",
    whatsappTopic: "Microagulhamento"
  },
  {
    slug: "tratamentos-corporais",
    number: "08",
    category: "corporal",
    categoryLabel: "Corporal",
    name: "Tratamentos Corporais",
    shortDesc: "Protocolos sob medida para contorno, textura e bem-estar do corpo.",
    image: "assets/body-postop.jpg",
    whatIs: "Linha de cuidados estéticos personalizados que combina recursos manuais e protocolos específicos para atender diferentes áreas do corpo.",
    whoFor: "Para quem deseja cuidar de retenção de líquidos, aspecto da pele, firmeza ou contorno corporal de forma acolhedora e progressiva.",
    howWorks: "A escolha dos protocolos parte de uma avaliação individual do estilo de vida, objetivos e características da região a ser cuidada.",
    sessions: "Geralmente estruturados em plano de sessões semanais ou quinzenais, ajustados conforme evolução.",
    care: "Hidratação adequada, alimentação equilibrada e rotina de movimento potencializam o cuidado realizado na clínica.",
    duration: "Resultados variam conforme o protocolo escolhido, a constância nas sessões e os hábitos individuais.",
    whatsappTopic: "Tratamentos Corporais"
  },
  {
    slug: "pos-operatorio",
    number: "09",
    category: "corporal",
    categoryLabel: "Corporal",
    name: "Pós-operatório",
    shortDesc: "Acolhimento técnico e delicado para atravessar a recuperação com segurança.",
    image: "assets/body-postop.jpg",
    whatIs: "Acompanhamento estético especializado no período pós-cirúrgico, com manobras suaves como drenagem linfática e condutas voltadas ao conforto e à recuperação tecidual.",
    whoFor: "Pacientes em recuperação de procedimentos cirúrgicos estéticos que contam com liberação médica para o cuidado pós-operatório.",
    howWorks: "Cada sessão respeita rigorosamente a fase da cicatrização, o conforto da paciente e as recomendações do cirurgião responsável.",
    sessions: "Número e frequência definidos conforme tipo de cirurgia, fase de recuperação e orientação médica.",
    care: "Uso correto de malhas/cintas (quando prescrito pelo médico), repouso, hidratação e comunicação aberta sobre qualquer desconforto.",
    duration: "Acompanha o tempo de recuperação de cada organismo até a estabilização orientada pela equipe médica.",
    whatsappTopic: "Pós-operatório"
  },
  {
    slug: "tratamento-de-vasinhos",
    number: "10",
    category: "corporal",
    categoryLabel: "Corporal",
    name: "Tratamento de Vasinhos nas Pernas",
    shortDesc: "Cuidado estético para suavizar a aparência dos microvasos com avaliação cuidadosa.",
    image: "assets/body-postop.jpg",
    whatIs: "Abordagem estética voltada à melhora visual de pequenos vasos superficiais (telangiectasias) nas pernas, realizada apenas após avaliação criteriosa.",
    whoFor: "Pessoas incomodadas com a aparência estética de vasinhos superficiais que desejam esclarecer possibilidades seguras de cuidado.",
    howWorks: "Na consulta inicial avalia-se o aspecto e a localização dos vasos; quando necessário, orienta-se avaliação vascular complementar antes de qualquer conduta estética.",
    sessions: "Variável de acordo com a extensão e resposta individual de cada região.",
    care: "Evitar exposição solar na área tratada, seguir orientações de repouso relativo e cuidados específicos passados no atendimento.",
    duration: "A evolução é acompanhada gradualmente nas sessões de retorno e pode exigir cuidados contínuos conforme predisposição individual.",
    whatsappTopic: "Tratamento de Vasinhos nas Pernas"
  }
];

window.CARE_OBJECTIVES = [
  {
    id: "contornos",
    label: "Redefinir contornos",
    eyebrow: "Proporção & equilíbrio",
    observe: "Linha da mandíbula, projeção do queixo, simetria dos lábios e harmonia entre os terços do rosto.",
    paths: ["Preenchimento (Lábios ou Mento)", "Harmonização Facial", "Bioestimulador de Colágeno"],
    summary: "O objetivo não é criar traços novos, mas realçar a arquitetura natural que já sustenta a sua expressão.",
    msg: "Olá! Vim pelo site da Dra. Lis Lopes e meu objetivo é: redefinir contornos com naturalidade. Gostaria de agendar uma avaliação."
  },
  {
    id: "expressao",
    label: "Suavizar a expressão",
    eyebrow: "Leveza & descanso",
    observe: "Linhas dinâmicas em movimento, força muscular na testa e glabela, e o ar descansado do olhar.",
    paths: ["Botox / Toxina Botulínica", "Microagulhamento", "Harmonização Facial"],
    summary: "Preservamos o movimento verdadeiro do rosto para que o resultado seja sentido como um olhar mais sereno.",
    msg: "Olá! Vim pelo site da Dra. Lis Lopes e meu objetivo é: suavizar a expressão mantendo minha naturalidade. Gostaria de agendar uma avaliação."
  },
  {
    id: "firmeza",
    label: "Recuperar firmeza",
    eyebrow: "Sustentação gradual",
    observe: "Elasticidade, espessura da pele, sinais de flacidez facial ou corporal e resposta ao colágeno.",
    paths: ["Bioestimulador de Colágeno", "Fios de PDO", "Tratamentos Corporais"],
    summary: "Cuidado regenerativo construído com tempo, ativando a própria força da pele sem exageros.",
    msg: "Olá! Vim pelo site da Dra. Lis Lopes e meu objetivo é: recuperar firmeza da pele. Gostaria de agendar uma avaliação."
  },
  {
    id: "iluminar",
    label: "Iluminar a pele",
    eyebrow: "Textura & viço",
    observe: "Luminosidade natural, poros, textura irregular, marcas superficiais e rotina de cuidado em casa.",
    paths: ["Microagulhamento", "Bioestimulador de Colágeno", "Botox / Toxina Botulínica"],
    summary: "Quando a pele está saudável e viçosa, até os traços mais simples ganham uma presença inconfundível.",
    msg: "Olá! Vim pelo site da Dra. Lis Lopes e meu objetivo é: iluminar a pele e melhorar o viço. Gostaria de agendar uma avaliação."
  },
  {
    id: "corpo",
    label: "Cuidar do corpo",
    eyebrow: "Bem-estar & contorno",
    observe: "Contorno corporal, retenção, qualidade da pele, fase de pós-operatório e vasinhos superficiais.",
    paths: ["Harmonização Glútea", "Tratamentos Corporais", "Pós-operatório", "Tratamento de Vasinhos nas Pernas"],
    summary: "Um olhar atento ao corpo inteiro, unindo técnica, conforto e acompanhamento respeitoso.",
    msg: "Olá! Vim pelo site da Dra. Lis Lopes e meu objetivo é: cuidar do corpo. Gostaria de agendar uma avaliação."
  }
];

window.FACE_AREAS = [
  {
    id: 1, third: "superior", thirdLabel: "Terço superior",
    name: "Testa", x: 50.1, y: 28.7,
    note: "Avaliamos a movimentação muscular e as linhas horizontais para buscar suavidade e descanso sem congelar a expressão.",
    focus: "Linhas dinâmicas · Equilíbrio do olhar",
    links: [{ label: "Botox / Toxina Botulínica", slug: "botox-toxina-botulinica" }]
  },
  {
    id: 2, third: "superior", thirdLabel: "Terço superior",
    name: "Glabela (entre sobrancelhas)", x: 49.3, y: 40.1,
    note: "Região responsável pelo ar de tensão ou cansaço. Tratada com leitura cuidadosa da força de contração de cada músculo.",
    focus: "Suavidade de expressão · Prevenção",
    links: [{ label: "Botox / Toxina Botulínica", slug: "botox-toxina-botulinica" }]
  },
  {
    id: 3, third: "superior", thirdLabel: "Terço superior",
    name: "Sobrancelhas e olhar", x: 31.2, y: 40.1,
    note: "Observamos simetria, leveza do olhar e o posicionamento natural das sobrancelhas ao sorrir.",
    focus: "Leveza · Simetria do olhar",
    links: [
      { label: "Botox / Toxina Botulínica", slug: "botox-toxina-botulinica" },
      { label: "Fios de PDO", slug: "fios-de-pdo" }
    ]
  },
  {
    id: 4, third: "medio", thirdLabel: "Terço médio",
    name: "Olheiras e região periorbital", x: 65.1, y: 51.8,
    note: "Atenção à profundidade, qualidade da pele e vascularização antes de indicar qualquer cuidado.",
    focus: "Luminosidade · Descanso visual",
    links: [
      { label: "Harmonização Facial", slug: "harmonizacao-facial" },
      { label: "Microagulhamento", slug: "microagulhamento" }
    ]
  },
  {
    id: 5, third: "medio", thirdLabel: "Terço médio",
    name: "Maçãs do rosto (malar)", x: 30.4, y: 58.1,
    note: "Estrutura essencial para sustentação e equilíbrio do rosto, sempre respeitando a proporção individual.",
    focus: "Sustentação · Viço e firmeza",
    links: [
      { label: "Bioestimulador de Colágeno", slug: "bioestimulador-de-colageno" },
      { label: "Harmonização Facial", slug: "harmonizacao-facial" }
    ]
  },
  {
    id: 6, third: "medio", thirdLabel: "Terço médio",
    name: "Nariz", x: 50.1, y: 59.6,
    note: "Analisamos o perfil e a harmonia entre testa, lábios e queixo; qualquer adequação é definida apenas em consulta.",
    focus: "Equilíbrio de perfil",
    links: [{ label: "Harmonização Facial", slug: "harmonizacao-facial" }]
  },
  {
    id: 7, third: "medio", thirdLabel: "Terço médio",
    name: "Sulco nasogeniano", x: 36.2, y: 67.0,
    note: "Muitas vezes reflete perda de sustentação acima da área. Por isso avaliamos o rosto como um todo antes de agir.",
    focus: "Suporte tecidual · Colágeno",
    links: [
      { label: "Bioestimulador de Colágeno", slug: "bioestimulador-de-colageno" },
      { label: "Fios de PDO", slug: "fios-de-pdo" }
    ]
  },
  {
    id: 8, third: "inferior", thirdLabel: "Terço inferior",
    name: "Lábios", x: 50.1, y: 72.1,
    note: "Foco em hidratação, desenho natural e proporção delicada entre lábio superior e inferior — sem exageros.",
    focus: "Hidratação · Contorno delicado",
    links: [{ label: "Preenchimento (Lábios ou Mento)", slug: "preenchimento-labial-e-mento" }]
  },
  {
    id: 9, third: "inferior", thirdLabel: "Terço inferior",
    name: "Queixo (mento)", x: 50.1, y: 82.4,
    note: "Pequenos ajustes de equilíbrio no mento podem harmonizar todo o perfil de forma surpreendentemente sutil.",
    focus: "Projeção equilibrada · Perfil",
    links: [{ label: "Preenchimento (Lábios ou Mento)", slug: "preenchimento-labial-e-mento" }]
  },
  {
    id: 10, third: "inferior", thirdLabel: "Terço inferior",
    name: "Mandíbula", x: 73.0, y: 72.9,
    note: "Observamos contorno, firmeza tecidual e transição rosto-pescoço para planejar definição sem peso.",
    focus: "Definição · Firmeza de contorno",
    links: [
      { label: "Fios de PDO", slug: "fios-de-pdo" },
      { label: "Bioestimulador de Colágeno", slug: "bioestimulador-de-colageno" }
    ]
  }
];

window.RITUAL_STEPS = [
  { num: "01", title: "Encontro", desc: "Uma recepção calma na Vila do Tinguá, sem pressa. Antes de qualquer técnica, existe uma conversa verdadeira sobre como você se sente hoje." },
  { num: "02", title: "Leitura", desc: "Análise cuidadosa das proporções, da expressão em movimento e da saúde da sua pele — observando o conjunto, nunca um detalhe isolado." },
  { num: "03", title: "Curadoria", desc: "Desenho de um plano sob medida com prioridades claras, explicação de cada etapa e valores apresentados com transparência na avaliação." },
  { num: "04", title: "Experiência", desc: "Procedimento conduzido com delicadeza, preparo cuidadoso e foco total no seu conforto, respeitando a naturalidade dos seus traços." },
  { num: "05", title: "Continuidade", desc: "Acompanhamento pós-atendimento próximo, orientações simples para o dia a dia e retorno programado para cuidar da evolução." }
];

window.FAQS = [
  {
    q: "Os procedimentos doem?",
    a: "Cada pessoa tem uma sensibilidade diferente, por isso priorizamos o conforto em todas as etapas. Utilizamos preparo cuidadoso e recursos anestésicos tópicos ou locais quando indicados, explicando tudo com calma antes de iniciar."
  },
  {
    q: "Quanto tempo dura o efeito?",
    a: "A duração varia conforme o procedimento escolhido, o produto utilizado, o metabolismo e os hábitos de cada paciente. Por isso não prometemos prazos fixos: na avaliação explicamos a evolução esperada para o seu caso."
  },
  {
    q: "Quantas sessões vou precisar?",
    a: "Depende do seu objetivo e da leitura clínica da região. Alguns cuidados podem começar em sessão única, enquanto protocolos de colágeno, pele ou corpo costumam ser planejados em etapas graduais."
  },
  {
    q: "Preciso passar por uma avaliação antes?",
    a: "Sim. A avaliação individual é essencial para ouvir seus desejos, analisar indicações e contraindicações com segurança e propor apenas o que faz sentido para você — sem padronizações."
  },
  {
    q: "Como funciona o pós-procedimento?",
    a: "Ao final do atendimento você recebe orientações claras e personalizadas (como cuidados com sol, exercício físico e hidratação) e conta com acompanhamento para tirar dúvidas durante a recuperação."
  },
  {
    q: "Quais são os valores e formas de pagamento?",
    a: "O valor é apresentado na avaliação, pois depende diretamente do plano individual desenhado para o seu objetivo. As condições e formas de pagamento são informadas com transparência durante o atendimento — [a confirmar com a Dra. Lis Lopes]."
  },
  {
    q: "Onde fica a clínica?",
    a: "A clínica fica na Rua Nena, nº 12, Vila do Tinguá, em Queimados/RJ. Os horários de atendimento estão [a confirmar com a Dra. Lis Lopes]."
  },
  {
    q: "Como faço para agendar?",
    a: "O agendamento está sendo organizado para acontecer diretamente pelo WhatsApp, com mensagem pronta conforme o assunto que você escolher aqui no site. Enquanto o número oficial é confirmado, você também pode nos encontrar no Instagram @dra.lislopes."
  }
];
