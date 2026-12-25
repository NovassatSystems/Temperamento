
const TEMPERAMENTOS = {
  S: {
    name: 'Sanguíneo',
    adjective: 'sanguíneo',
    color: '#C67A17',
    bg: '#FFF0D6',
    symbol: 'Sol',
    qualities: 'Quente e úmido',
    short: 'Expressividade e entusiasmo',
    description: 'Tende a se conectar rapidamente com as pessoas, perceber oportunidades e agir com espontaneidade. Costuma ganhar energia com conversas, novidades e experiências compartilhadas.',
    strengths: [
      'Comunicação e acolhimento',
      'Criatividade e entusiasmo',
      'Facilidade de adaptação'
    ],
    growth: [
      'Criar constância nas tarefas',
      'Ouvir antes de responder',
      'Sustentar compromissos após o entusiasmo inicial'
    ]
  },
  C: {
    name: 'Colérico',
    adjective: 'colérico',
    color: '#B64944',
    bg: '#FBE7E4',
    symbol: 'Chama',
    qualities: 'Quente e seco',
    short: 'Iniciativa e determinação',
    description: 'Tende a assumir a iniciativa, decidir com agilidade e buscar soluções concretas. Costuma valorizar autonomia, objetivos e resultados.',
    strengths: [
      'Determinação e iniciativa',
      'Capacidade de decisão',
      'Organização em torno de objetivos'
    ],
    growth: [
      'Dar espaço ao ritmo dos outros',
      'Cultivar paciência nas divergências',
      'Equilibrar firmeza e escuta'
    ]
  },
  M: {
    name: 'Melancólico',
    adjective: 'melancólico',
    color: '#3C638D',
    bg: '#E6EFF8',
    symbol: 'Montanha',
    qualities: 'Frio e seco',
    short: 'Profundidade e reflexão',
    description: 'Tende a observar detalhes, refletir antes de agir e buscar significado no que faz. Costuma valorizar qualidade, coerência e vínculos profundos.',
    strengths: [
      'Atenção aos detalhes',
      'Sensibilidade e profundidade',
      'Planejamento e dedicação'
    ],
    growth: [
      'Aceitar resultados suficientemente bons',
      'Não antecipar todos os problemas',
      'Expressar necessidades com clareza'
    ]
  },
  F: {
    name: 'Fleumático',
    adjective: 'fleumático',
    color: '#337868',
    bg: '#E0F2EB',
    symbol: 'Onda',
    qualities: 'Frio e úmido',
    short: 'Serenidade e estabilidade',
    description: 'Tende a manter a calma, considerar diferentes perspectivas e preservar a harmonia. Costuma valorizar estabilidade, cooperação e relações duradouras.',
    strengths: [
      'Paciência e constância',
      'Escuta e conciliação',
      'Equilíbrio em situações tensas'
    ],
    growth: [
      'Tomar iniciativa quando necessário',
      'Expressar opiniões com firmeza',
      'Enfrentar decisões sem adiá-las demais'
    ]
  }
};

const CATEGORIES = [
  { id: 'work', label: 'Trabalho e estudos', icon: 'briefcase' },
  { id: 'home', label: 'Casa e rotina', icon: 'home' },
  { id: 'church', label: 'Igreja e comunidade', icon: 'church' },
  { id: 'family', label: 'Família e convivência', icon: 'people' },
  { id: 'personal', label: 'Vida pessoal', icon: 'compass' }
];

const Q = (id, category, prompt, s, c, m, f) => ({
  id,
  category,
  prompt,
  options: { S: s, C: c, M: m, F: f }
});

const QUESTIONS = [

  // TRABALHO E ESTUDOS

  Q('w01', 'work',
    'Em um projeto novo, qual costuma ser sua primeira reação?',
    'Troco ideias com a equipe e imagino possibilidades.',
    'Defino um objetivo e começo a distribuir as tarefas.',
    'Examino os requisitos e preparo um plano detalhado.',
    'Escuto as propostas e identifico onde posso ajudar.'
  ),

  Q('w02', 'work',
    'Se surge uma urgência que muda o planejamento, o que você tende a fazer?',
    'Improviso e converso com quem pode ajudar.',
    'Reorganizo prioridades e tomo uma decisão rápida.',
    'Avalio os riscos e reviso o que precisa ser alterado.',
    'Mantenho a calma e ajusto meu ritmo ao da equipe.'
  ),

  Q('w03', 'work',
    'Ao participar de uma reunião, o que acontece com mais frequência?',
    'Contribuo com ideias e estimulo a conversa.',
    'Procuro encaminhar as decisões para algo concreto.',
    'Observo os detalhes e acrescento pontos que foram esquecidos.',
    'Escuto as pessoas e ajudo a chegar a um entendimento.'
  ),

  Q('w04', 'work',
    'Como você prefere receber um retorno sobre seu trabalho?',
    'Em uma conversa aberta que permita trocar impressões.',
    'De forma direta, com exemplos e objetivos claros.',
    'Com detalhes que me permitam compreender o que melhorar.',
    'Em um momento tranquilo, sem pressão desnecessária.'
  ),

  Q('w05', 'work',
    'Diante de uma tarefa repetitiva, como costuma trabalhar?',
    'Busco variar o processo para manter o interesse.',
    'Procuro agilizar o processo e concluir o quanto antes.',
    'Crio um padrão e verifico se tudo está correto.',
    'Sigo um ritmo constante até completar a tarefa.'
  ),

  Q('w06', 'work',
    'Quando há discordância sobre a melhor solução, você tende a…',
    'Apresentar novas ideias e conversar sobre alternativas.',
    'Defender uma solução e decidir como avançar.',
    'Comparar critérios, evidências e possíveis consequências.',
    'Ouvir os lados e buscar uma opção aceitável para todos.'
  ),

  Q('w07', 'work',
    'Você se sente mais realizado quando…',
    'O trabalho envolve colaboração e troca de experiências.',
    'Conquista uma meta ou supera um desafio.',
    'Entrega algo bem feito e cuidadosamente elaborado.',
    'Contribui de maneira consistente para o bem da equipe.'
  ),

  Q('w08', 'work',
    'Ao aprender uma nova ferramenta, qual abordagem é mais natural?',
    'Exploro possibilidades e compartilho descobertas.',
    'Experimento logo a ferramenta para resolver um problema.',
    'Estudo os fundamentos e sigo exemplos detalhados.',
    'Aprendo aos poucos e pratico até ganhar segurança.'
  ),

  Q('w09', 'work',
    'Se uma pessoa nova chega à equipe, você tende a…',
    'Puxar conversa e apresentar as pessoas.',
    'Explicar objetivos, prioridades e o que precisa ser feito.',
    'Compartilhar orientações e informações importantes.',
    'Acolher com tranquilidade e oferecer ajuda de forma discreta.'
  ),

  Q('w10', 'work',
    'Quando precisa entregar algo com prazo apertado, o que pesa mais?',
    'Manter a criatividade e a energia para terminar.',
    'Priorizar o essencial para cumprir a meta.',
    'Evitar falhas importantes antes de entregar.',
    'Manter um ritmo sustentável e cooperar com os demais.'
  ),

  // CASA E ROTINA

  Q('h01', 'home',
    'Quando há várias tarefas domésticas para fazer, você costuma…',
    'Começar pela que mais me anima e tornar o momento agradável.',
    'Organizar rapidamente as prioridades e colocar tudo em andamento.',
    'Planejar uma sequência para que nada fique esquecido.',
    'Fazer uma coisa de cada vez, sem perder a tranquilidade.'
  ),

  Q('h02', 'home',
    'Se um plano de lazer em casa muda de última hora, você…',
    'Sugere outra atividade e se empolga com a novidade.',
    'Escolhe uma alternativa e decide o que todos podem fazer.',
    'Precisa de um instante para repensar a programação.',
    'Aceita a mudança e acompanha o que for combinado.'
  ),

  Q('h03', 'home',
    'Como costuma demonstrar afeto no cotidiano?',
    'Com brincadeiras, abraços e conversas animadas.',
    'Com atitudes práticas que resolvem dificuldades.',
    'Com gestos especiais e atenção ao que é significativo.',
    'Com presença tranquila, cuidado e disponibilidade.'
  ),

  Q('h04', 'home',
    'Quando alguém deixa a casa desorganizada, qual reação se aproxima da sua?',
    'Comento e tento arrumar de um jeito leve.',
    'Peço que a situação seja resolvida e defino o que fazer.',
    'Percebo os detalhes e penso em como evitar que se repita.',
    'Prefiro ajustar as coisas com calma e conversar se necessário.'
  ),

  Q('h05', 'home',
    'Ao planejar uma refeição para todos, o que mais chama sua atenção?',
    'As possibilidades de combinar sabores e surpreender.',
    'Escolher logo o cardápio e organizar os preparos.',
    'Conferir ingredientes, receitas e preferências.',
    'Escolher algo conhecido que agrade a todos.'
  ),

  Q('h06', 'home',
    'De que maneira você costuma organizar compromissos pessoais?',
    'Anoto o principal e deixo espaço para improvisar.',
    'Estabeleço horários e objetivos para cumprir.',
    'Uso listas, detalhes e preparação antecipada.',
    'Mantenho uma rotina simples e estável.'
  ),

  Q('h07', 'home',
    'Quando uma conversa em casa se torna tensa, o que você tende a fazer?',
    'Falo sobre o que sinto e tento aliviar o clima.',
    'Aponto o problema e procuro uma solução.',
    'Reflito sobre o que foi dito antes de responder.',
    'Diminuo o tom e procuro acalmar os envolvidos.'
  ),

  Q('h08', 'home',
    'Ao comprar algo importante para a casa, como decide?',
    'Converso com pessoas e gosto de descobrir opções.',
    'Defino o que preciso e procuro a melhor escolha prática.',
    'Pesquiso características, comparo e verifico os detalhes.',
    'Prefiro uma escolha familiar e sem complicações.'
  ),

  Q('h09', 'home',
    'Como seria um sábado agradável para você?',
    'Atividades espontâneas, conversas e novidades.',
    'Resolver pendências e realizar algo que havia planejado.',
    'Dedicar tempo a um interesse pessoal com calma e profundidade.',
    'Descansar, estar com quem gosto e aproveitar a rotina.'
  ),

  Q('h10', 'home',
    'Quando uma pessoa da casa pede ajuda inesperadamente, você costuma…',
    'Acolher e conversar enquanto ajudo.',
    'Perguntar o que precisa e agir para resolver.',
    'Entender os detalhes antes de oferecer uma solução.',
    'Interromper o que faço com calma e apoiar no ritmo da pessoa.'
  ),

  // IGREJA E COMUNIDADE

  Q('i01', 'church',
    'Ao chegar a uma atividade na igreja ou comunidade, o que lhe é mais natural?',
    'Cumprimentar as pessoas e iniciar conversas.',
    'Ver o que precisa ser feito e tomar iniciativa.',
    'Observar o ambiente e entender bem a programação.',
    'Estar presente, ouvir e ajudar conforme a necessidade.'
  ),

  Q('i02', 'church',
    'Quando o grupo precisa organizar um evento, você prefere…',
    'Divulgar, envolver pessoas e criar ideias.',
    'Coordenar responsabilidades e encaminhar decisões.',
    'Preparar roteiros, materiais e conferir detalhes.',
    'Apoiar a equipe nos bastidores e manter a cooperação.'
  ),

  Q('i03', 'church',
    'Se alguém novo aparece no grupo, você tende a…',
    'Conversar com entusiasmo e apresentá-lo aos demais.',
    'Explicar como o grupo funciona e facilitar sua participação.',
    'Perguntar sobre seus interesses e oferecer orientações cuidadosas.',
    'Acolher discretamente e mostrar que há espaço para ele.'
  ),

  Q('i04', 'church',
    'Durante uma reflexão ou formação, o que mais prende sua atenção?',
    'Exemplos vivos e troca de experiências.',
    'Orientações práticas que posso colocar em ação.',
    'O significado profundo e os detalhes do conteúdo.',
    'Um ambiente sereno em que posso assimilar a mensagem.'
  ),

  Q('i05', 'church',
    'Se o grupo precisa lidar com opiniões diferentes, você costuma…',
    'Incentivar a conversa e encontrar novas possibilidades.',
    'Procurar definir um caminho para não ficar paralisado.',
    'Considerar cuidadosamente os argumentos e valores envolvidos.',
    'Escutar com atenção e buscar um ponto de encontro.'
  ),

  Q('i06', 'church',
    'Em uma ação solidária, qual tarefa mais combina com você?',
    'Mobilizar pessoas e incentivar a participação.',
    'Organizar metas, recursos e a execução.',
    'Planejar os materiais e acompanhar os detalhes.',
    'Servir com constância e apoiar quem precisa diretamente.'
  ),

  Q('i07', 'church',
    'Quando algo não sai como previsto em uma celebração ou encontro, você…',
    'Improvisa com naturalidade e ajuda a manter o clima leve.',
    'Assume a iniciativa de corrigir o imprevisto.',
    'Identifica o que ocorreu e pensa em como prevenir outra falha.',
    'Mantém a serenidade e dá suporte a quem precisa.'
  ),

  Q('i08', 'church',
    'Como prefere colaborar com um grupo ao longo do tempo?',
    'Participando de atividades variadas e convivendo com pessoas.',
    'Assumindo responsabilidades com objetivos definidos.',
    'Contribuindo com preparação cuidadosa e aprofundamento.',
    'Mantendo uma presença fiel e constante, mesmo sem destaque.'
  ),

  Q('i09', 'church',
    'Ao receber um convite para uma nova missão ou atividade, você tende a…',
    'Animar-se com a experiência e com as pessoas.',
    'Avaliar o desafio e decidir se pode assumi-lo.',
    'Refletir sobre o propósito e os compromissos envolvidos.',
    'Considerar se é possível encaixá-la na rotina com tranquilidade.'
  ),

  Q('i10', 'church',
    'Depois de um encontro comunitário, o que costuma permanecer mais em sua memória?',
    'As conversas, os rostos e os momentos de alegria.',
    'Os próximos passos e as decisões tomadas.',
    'As palavras e os ensinamentos que me tocaram.',
    'A sensação de convivência e de estar junto.'
  ),

  // FAMÍLIA E CONVIVÊNCIA

  Q('f01', 'family',
    'Em uma reunião com tios, primos ou outros familiares, você tende a…',
    'Circular, conversar e animar o ambiente.',
    'Ajudar a organizar o encontro e resolver o que falta.',
    'Ter conversas mais profundas com algumas pessoas.',
    'Acompanhar o grupo e aproveitar o momento com tranquilidade.'
  ),

  Q('f02', 'family',
    'Ao reencontrar alguém que não vê há muito tempo, você costuma…',
    'Demonstrar entusiasmo e fazer várias perguntas.',
    'Perguntar sobre os principais acontecimentos e planos.',
    'Dar atenção às mudanças e às histórias importantes.',
    'Acolher com calma e ouvir como a pessoa está.'
  ),

  Q('f03', 'family',
    'Se familiares discordam durante um almoço, o que você faz mais naturalmente?',
    'Tento recuperar a leveza da conversa.',
    'Procuro esclarecer os pontos e chegar a uma resolução.',
    'Penso sobre as razões e o significado da discussão.',
    'Tento apaziguar o conflito sem alimentar a tensão.'
  ),

  Q('f04', 'family',
    'Quando alguém que você ama está passando por uma dificuldade, você…',
    'Procura conversar e oferecer ânimo.',
    'Busca alternativas práticas e maneiras de ajudar.',
    'Escuta com profundidade e tenta compreender o sofrimento.',
    'Fica disponível e oferece apoio constante.'
  ),

  Q('f05', 'family',
    'Para organizar uma viagem com parentes ou amigos, você prefere…',
    'Explorar destinos e sugerir atividades diferentes.',
    'Definir orçamento, datas e responsabilidades.',
    'Pesquisar detalhes, itinerários e opções de hospedagem.',
    'Escolher um plano confortável e agradável para todos.'
  ),

  Q('f06', 'family',
    'Quando recebe uma crítica de alguém próximo, você tende a…',
    'Expressar o que sente e retomar a convivência depois.',
    'Dialogar diretamente para entender e esclarecer a crítica.',
    'Refletir bastante sobre o comentário e suas implicações.',
    'Evitar uma reação imediata e conversar em momento tranquilo.'
  ),

  Q('f07', 'family',
    'Em um aniversário ou comemoração familiar, qual contribuição mais lhe atrai?',
    'Animar o encontro e envolver as pessoas.',
    'Organizar o andamento e garantir que tudo aconteça.',
    'Preparar cuidadosamente uma lembrança ou homenagem.',
    'Ajudar discretamente e garantir que todos estejam confortáveis.'
  ),

  Q('f08', 'family',
    'Como costuma reagir quando um parente muda um combinado?',
    'Adapto o plano e sugiro algo diferente.',
    'Procuro estabelecer um novo combinado claro.',
    'Penso sobre o impacto da mudança e reorganizo os detalhes.',
    'Aceito a alteração se for possível e evito criar tensão.'
  ),

  Q('f09', 'family',
    'Se precisa dar um conselho a alguém próximo, você geralmente…',
    'Compartilha experiências e incentiva a pessoa.',
    'Aponta possibilidades de ação e próximos passos.',
    'Ajuda a entender as causas e consequências da decisão.',
    'Escuta com calma e deixa a pessoa refletir no próprio ritmo.'
  ),

  Q('f10', 'family',
    'O que mais valoriza em amizades e relações familiares?',
    'A alegria de estar junto e compartilhar experiências.',
    'A confiança para contar uns com os outros em decisões importantes.',
    'A profundidade, lealdade e compreensão mútua.',
    'A estabilidade, a aceitação e a presença nos momentos simples.'
  ),

  // VIDA PESSOAL

  Q('p01', 'personal',
    'Quando tem uma ideia nova, o que você mais costuma fazer?',
    'Compartilhá-la com entusiasmo e explorar possibilidades.',
    'Transformá-la em objetivo e começar a agir.',
    'Refletir, pesquisar e estruturar um plano.',
    'Deixar a ideia amadurecer antes de incorporá-la à rotina.'
  ),

  Q('p02', 'personal',
    'Em um ambiente desconhecido, qual reação lhe é mais familiar?',
    'Exploro e puxo conversa quando surge a oportunidade.',
    'Busco entender como as coisas funcionam e tomo iniciativa.',
    'Observo antes de agir para compreender o contexto.',
    'Vou me ambientando aos poucos e sigo com tranquilidade.'
  ),

  Q('p03', 'personal',
    'Quando algo importante dá errado, o que acontece primeiro?',
    'Preciso expressar o que aconteceu e recuperar o ânimo.',
    'Procuro corrigir a situação e seguir adiante.',
    'Analiso as razões do ocorrido e o que poderia ter feito diferente.',
    'Faço uma pausa para recuperar a calma antes de agir.'
  ),

  Q('p04', 'personal',
    'Qual modo de descansar costuma funcionar melhor para você?',
    'Encontrar pessoas, mudar de ambiente ou fazer algo divertido.',
    'Praticar uma atividade que me desafie ou dê sensação de realização.',
    'Ler, escrever, criar ou dedicar tempo à reflexão.',
    'Desacelerar em um ambiente tranquilo e familiar.'
  ),

  Q('p05', 'personal',
    'Quando precisa fazer uma escolha difícil, você tende a…',
    'Conversar sobre possibilidades e perceber o que me inspira.',
    'Definir o objetivo e escolher a opção mais eficaz.',
    'Examinar critérios e imaginar as consequências de cada opção.',
    'Considerar o que preserva equilíbrio e estabilidade.'
  ),

  Q('p06', 'personal',
    'Ao receber um elogio, o que é mais natural para você?',
    'Demonstrar alegria e compartilhar o momento.',
    'Agradecer e sentir motivação para novos desafios.',
    'Valorizar o reconhecimento e refletir sobre o que ele significa.',
    'Agradecer de forma discreta, sem buscar destaque.'
  ),

  Q('p07', 'personal',
    'Se precisa esperar muito por algo, qual tendência reconhece?',
    'Procuro uma distração ou inicio uma conversa.',
    'Busco alternativas para não perder tempo.',
    'Penso no que está causando a demora e no que posso planejar.',
    'Aguardo com paciência, aproveitando o intervalo.'
  ),

  Q('p08', 'personal',
    'Em relação às suas emoções, você costuma…',
    'Expressá-las com facilidade e intensidade no momento.',
    'Percebê-las e canalizá-las para alguma atitude.',
    'Vivê-las profundamente e refletir sobre elas.',
    'Sentir de forma mais reservada e buscar equilíbrio.'
  ),

  Q('p09', 'personal',
    'Qual desafio pessoal parece mais familiar?',
    'Manter o foco quando aparecem novidades.',
    'Ter paciência quando os outros têm um ritmo diferente.',
    'Aceitar que nem tudo precisa sair exatamente como imaginei.',
    'Tomar iniciativa mesmo quando prefiro manter a estabilidade.'
  ),

  Q('p10', 'personal',
    'O que mais ajuda você a manter a motivação em um objetivo longo?',
    'Variar as atividades e celebrar pequenas conquistas com pessoas.',
    'Acompanhar o progresso e superar novas metas.',
    'Ter um propósito claro e ver que o trabalho tem qualidade.',
    'Manter um ritmo regular e pequenas ações constantes.'
  )
];
