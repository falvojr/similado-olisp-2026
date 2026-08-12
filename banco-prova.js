// Banco do Modo Prova: textos mais longos, gêneros variados e questões de inferência,
// no formato da Fase 2 da OLISP (20 questões, múltipla escolha de resposta única).
//
// Cada texto tem `perguntas` com o número exato de questões que o BLUEPRINT_PROVA pede
// para aquele grupo. Todas as questões têm a alternativa correta na posição 0: a ordem
// é embaralhada na hora de montar a prova.

// Habilidades cobradas, no espírito dos descritores de leitura da Prova Paulista/Saeb.
// Viram o relatório de desempenho no fim da prova.
const HABILIDADES = {
  localizar:    'Localizar informação',
  inferir:      'Inferir informação',
  vocabulario:  'Sentido de palavra ou expressão',
  tema:         'Tema e ideia central',
  finalidade:   'Gênero e finalidade',
  opiniao:      'Fato e opinião',
  humor:        'Humor e ironia',
  recursos:     'Recursos gráficos e visuais',
  coesao:       'Referência e coesão',
  argumentacao: 'Argumentação'
};

const FONTE_PADRAO = 'Texto original, escrito para este treino.';

const BANCO_PROVA = {

  // ---------------------------------------------------------------- reportagem
  reportagem: [
    {
      genero:'reportagem', generoLabel:'Reportagem', icone:'🗞️',
      titulo:'Por que tanta gente da sua idade está dormindo mal?',
      fonte:FONTE_PADRAO,
      corpo:[
        'Se você já foi dormir tarde e acordou no dia seguinte com a sensação de que o despertador tocou cedo demais, saiba que não está sozinho. Uma pesquisa feita com 1.200 estudantes de 11 a 14 anos mostrou que 6 em cada 10 dormem menos do que as 9 horas recomendadas para a idade.',
        'Entre os motivos apontados pelos próprios estudantes, o mais citado foi o uso de telas à noite: 68% disseram que ficam no celular na cama antes de dormir. A neurologista Camila Prado explica o problema: "A luz da tela engana o cérebro. Ele entende que ainda é dia e atrasa a produção da melatonina, o hormônio que dá sono".',
        'O efeito aparece no dia seguinte, e não só no cansaço. Professores relatam que a primeira aula virou a mais difícil do dia. "Não é preguiça, é sono mesmo. O aluno até tenta, mas o cérebro dele ainda não acordou", diz o professor de Matemática Rogério Alves.',
        'A boa notícia é que mudanças pequenas funcionam. Especialistas sugerem desligar as telas 40 minutos antes de deitar e manter um horário parecido para dormir, inclusive nos fins de semana. Segundo a pesquisa, os estudantes que seguiram essas duas regras por um mês relataram acordar mais dispostos.'
      ],
      perguntas:[
        { habilidade:'finalidade',
          enunciado:'Esse texto é uma reportagem, e não uma notícia curta. O que mais indica isso?',
          opcoes:[
            'Ele aprofunda um tema com dados de pesquisa e ouve mais de uma pessoa entendida no assunto',
            'Ele conta um fato que aconteceu num único dia, com hora e local exatos',
            'Ele tenta convencer o leitor a comprar um produto para dormir melhor',
            'Ele apresenta uma história inventada, com personagens e um ensinamento no fim'
          ], correta:0,
          comentario:'A notícia informa um acontecimento pontual. A reportagem investiga um tema: traz pesquisa, números, causas, consequências e mais de uma voz. Aqui aparecem uma neurologista e um professor, além dos dados. Isso é reportagem.' },
        { habilidade:'inferir',
          enunciado:'A fala do professor Rogério ("Não é preguiça, é sono mesmo") foi incluída na reportagem principalmente para:',
          opcoes:[
            'mostrar que o problema do sono aparece também dentro da sala de aula',
            'criticar os alunos que chegam atrasados na primeira aula',
            'provar que a aula de Matemática é a mais difícil de todas',
            'ensinar os professores a darem aulas mais interessantes'
          ], correta:0,
          comentario:'O parágrafo começa dizendo que "o efeito aparece no dia seguinte". A fala do professor serve de exemplo desse efeito na escola. Repara que ele não critica ninguém: ao contrário, ele defende os alunos ao dizer que não é preguiça.' },
        { habilidade:'opiniao',
          enunciado:'Qual dos trechos abaixo é um FATO apurado pela reportagem, e não uma opinião?',
          opcoes:[
            '"68% disseram que ficam no celular na cama antes de dormir"',
            '"A boa notícia é que mudanças pequenas funcionam"',
            '"a primeira aula virou a mais difícil do dia"',
            '"saiba que não está sozinho"'
          ], correta:0,
          comentario:'Fato é o que dá para verificar. O número de 68% veio da pesquisa e pode ser conferido. Já "boa notícia", "a mais difícil" e "não está sozinho" são avaliações de quem escreveu ou de quem foi entrevistado.' }
      ]
    },
    {
      genero:'reportagem', generoLabel:'Reportagem', icone:'🗞️',
      titulo:'Para onde vai o lixo que sai da sua casa?',
      fonte:FONTE_PADRAO,
      corpo:[
        'Todo dia o caminhão passa, leva os sacos da calçada e o assunto parece encerrado. Mas a viagem do lixo está só começando.',
        'No Brasil, a maior parte do que é jogado fora vai parar em aterros sanitários: áreas preparadas com camadas de proteção no solo, onde o lixo é compactado e coberto com terra. Outra parte, porém, ainda termina em lixões a céu aberto, sem nenhuma proteção.',
        'O que quase ninguém vê é o que acontece embaixo da terra. Enquanto se decompõe, o lixo orgânico libera um líquido escuro chamado chorume, capaz de contaminar os lençóis freáticos, as reservas de água que ficam no subsolo. Um aterro bem construído recolhe esse líquido por tubulações; um lixão simplesmente deixa escorrer.',
        '"A pergunta certa não é para onde o lixo vai, e sim quanto lixo a gente produz", afirma a engenheira ambiental Tereza Nakano. Segundo ela, cada brasileiro descarta em média 1 quilo por dia, e mais de um terço disso poderia ser reciclado ou virar adubo.'
      ],
      perguntas:[
        { habilidade:'vocabulario',
          enunciado:'No terceiro parágrafo, a expressão "lençóis freáticos" se refere a:',
          opcoes:[
            'reservas de água que ficam embaixo da terra',
            'camadas de proteção instaladas no fundo do aterro',
            'tubulações que recolhem o líquido escuro',
            'sacos de lixo empilhados a céu aberto'
          ], correta:0,
          comentario:'O próprio texto explica a expressão logo depois da vírgula: "os lençóis freáticos, as reservas de água que ficam no subsolo". Quando aparece uma palavra difícil, vale procurar se o texto se explica ali perto.' },
        { habilidade:'localizar',
          enunciado:'De acordo com o texto, quanto lixo cada brasileiro descarta, em média?',
          opcoes:[
            '1 quilo por dia',
            '1 quilo por semana',
            'Um terço de quilo por dia',
            '60 quilos por ano'
          ], correta:0,
          comentario:'Está no último parágrafo: "cada brasileiro descarta em média 1 quilo por dia". Em questões com número, a unidade de tempo faz toda a diferença: por dia é bem diferente de por semana.' },
        { habilidade:'inferir',
          enunciado:'Ao dizer que "a pergunta certa não é para onde o lixo vai, e sim quanto lixo a gente produz", a engenheira quer:',
          opcoes:[
            'deslocar a atenção do destino do lixo para a quantidade que cada pessoa gera',
            'defender que os lixões a céu aberto são melhores que os aterros',
            'ensinar passo a passo como separar o lixo reciclável em casa',
            'avisar que os caminhões de coleta vão parar de passar'
          ], correta:0,
          comentario:'Ela não responde à pergunta do título: ela troca a pergunta. Ao dizer que a questão é "quanto lixo a gente produz", puxa a responsabilidade para o consumo de cada um, não só para o destino final.' }
      ]
    }
  ],

  // ------------------------------------------------------------------- tirinha
  tirinha: [
    {
      genero:'tirinha', generoLabel:'Tirinha', icone:'🗯️',
      titulo:'Só uma coisinha rápida',
      fonte:FONTE_PADRAO,
      html:`
        <div class="tirinha">
          <div class="quadro">
            <span class="quadro-num">1</span>
            <p class="balao">Hoje eu vou ler um livro inteiro!</p>
            <span class="quadro-cena">🌤️😄📕</span>
          </div>
          <div class="quadro">
            <span class="quadro-num">2</span>
            <p class="balao">Só vou ver uma coisinha rápida antes...</p>
            <span class="quadro-cena">🛋️📱</span>
          </div>
          <div class="quadro">
            <span class="quadro-num">3</span>
            <p class="balao">...e o livro continua na página 1.</p>
            <span class="quadro-cena">🌙😵📱</span>
          </div>
        </div>`,
      perguntas:[
        { habilidade:'humor',
          enunciado:'O efeito de humor da tirinha nasce principalmente:',
          opcoes:[
            'da distância entre o que a personagem planejou e o que ela realmente fez',
            'do fato de a personagem não saber ler o livro que escolheu',
            'de a personagem ter perdido o celular no meio da história',
            'da briga entre a personagem e alguém que aparece no terceiro quadro'
          ], correta:0,
          comentario:'No primeiro quadro ela promete ler um livro inteiro. No terceiro, o livro continua na página 1. A graça está justamente nesse contraste entre a intenção e o resultado, uma situação que o leitor reconhece.' },
        { habilidade:'recursos',
          enunciado:'A lua que aparece no terceiro quadro serve para mostrar que:',
          opcoes:[
            'muitas horas se passaram enquanto a personagem estava no celular',
            'a personagem prefere ler os livros dela durante a noite',
            'o livro escolhido por ela era sobre astronomia',
            'a personagem foi dormir cedo naquele dia'
          ], correta:0,
          comentario:'No primeiro quadro o céu está de dia; no terceiro aparece a lua. Numa tirinha, a imagem também conta a história: aqui, ela marca a passagem do tempo sem precisar de nenhuma palavra.' }
      ]
    },
    {
      genero:'tirinha', generoLabel:'Tirinha', icone:'🗯️',
      titulo:'O sabe-tudo',
      fonte:FONTE_PADRAO,
      html:`
        <div class="tirinha">
          <div class="quadro">
            <span class="quadro-num">1</span>
            <p class="balao">Eu sei tudo sobre voar!</p>
            <span class="quadro-cena">🦜🌳</span>
          </div>
          <div class="quadro">
            <span class="quadro-num">2</span>
            <p class="balao direita">E de noite, você já voou?</p>
            <span class="quadro-cena">🦜🦉</span>
          </div>
          <div class="quadro">
            <span class="quadro-num">3</span>
            <p class="balao">...eu sei tudo sobre voar de dia.</p>
            <span class="quadro-cena">🦜😳🦉</span>
          </div>
        </div>`,
      perguntas:[
        { habilidade:'humor',
          enunciado:'O efeito de humor da tirinha está em:',
          opcoes:[
            'o papagaio diminuir a própria afirmação depois da pergunta da coruja',
            'a coruja não saber voar durante o dia nem durante a noite',
            'o papagaio se recusar a responder qualquer pergunta',
            'os dois pássaros descobrirem que moram na mesma árvore'
          ], correta:0,
          comentario:'Ele começa dizendo que sabe tudo sobre voar. Uma pergunta simples basta para ele recuar e acrescentar "de dia". A graça está nesse encolhimento da fala, que desmonta o "sabe-tudo".' },
        { habilidade:'recursos',
          enunciado:'As reticências no começo da fala do terceiro quadro ("...eu sei tudo sobre voar de dia") indicam:',
          opcoes:[
            'uma pausa constrangida de quem foi pego de surpresa e mudou o que ia dizer',
            'que outro personagem interrompeu a fala do papagaio no meio',
            'que o papagaio está falando muito alto, quase gritando',
            'que falta um trecho do texto que o leitor precisa inventar'
          ], correta:0,
          comentario:'As reticências marcam hesitação. Junto com a cara de espanto do papagaio, elas mostram o segundo de silêncio entre a pergunta da coruja e a resposta remendada. É um recurso gráfico que dá o tom da fala.' }
      ]
    }
  ],

  // --------------------------------------------------------------------- poema
  poema: [
    {
      genero:'poema', generoLabel:'Poema', icone:'🪶',
      titulo:'Inventário de bolso',
      fonte:FONTE_PADRAO,
      html:`
        <div class="poema">
          <p>No meu bolso cabe<br>um bilhete amassado,<br>meia moeda de sorte<br>e um fio de barbante.</p>
          <p>Cabe também o resto da tarde<br>que eu não quis gastar.</p>
          <p>E cabe um segredo,<br>mas esse eu não conto:<br>segredo em bolso furado<br>escorre pelo chão.</p>
        </div>`,
      perguntas:[
        { habilidade:'inferir',
          enunciado:'O verso "Cabe também o resto da tarde que eu não quis gastar" dá a entender que o eu lírico:',
          opcoes:[
            'guardou um tempo livre que ainda não usou, como quem guarda um objeto',
            'estava com muita pressa e precisou ir embora antes do fim da tarde',
            'gastou todo o dinheiro que tinha no bolso naquela tarde',
            'não gostou nem um pouco da tarde que passou'
          ], correta:0,
          comentario:'O poema coloca a tarde na mesma lista do bilhete, da moeda e do barbante: coisas que cabem no bolso. O verbo "gastar", que normalmente combina com dinheiro, reforça a ideia de tempo guardado para usar depois.' },
        { habilidade:'vocabulario',
          enunciado:'Os versos finais ("segredo em bolso furado / escorre pelo chão") querem dizer que:',
          opcoes:[
            'quem não sabe guardar segredo acaba deixando ele escapar',
            'segredos devem ser escritos em papel para não serem esquecidos',
            'é impossível carregar objetos pequenos em bolsos rasgados',
            'o eu lírico perdeu a moeda de sorte por causa do furo'
          ], correta:0,
          comentario:'O bolso furado não é um bolso de verdade aqui: é imagem de quem não consegue segurar o que sabe. Por isso o eu lírico diz que tem um segredo, mas não conta.' },
        { habilidade:'tema',
          enunciado:'O poema trata principalmente:',
          opcoes:[
            'do valor das coisas pequenas que a gente carrega e guarda',
            'da importância de economizar dinheiro desde cedo',
            'do medo de perder objetos em lugares públicos',
            'das regras para contar um segredo a um amigo'
          ], correta:0,
          comentario:'Cada estrofe coloca no bolso algo miúdo: um bilhete, meia moeda, um barbante, uma tarde, um segredo. Somando tudo, o poema fala do afeto por essas pequenas coisas, não de dinheiro nem de perda.' }
      ]
    },
    {
      genero:'poema', generoLabel:'Poema', icone:'🪶',
      titulo:'Receita de dia bom',
      fonte:FONTE_PADRAO,
      html:`
        <div class="poema">
          <p>Pegue uma manhã sem pressa,<br>dessas que ninguém apressa.<br>Junte duas horas de sol<br>e uma amiga por perto.</p>
          <p>Misture devagar.<br>Se ficar sem graça,<br>acrescente uma música alta<br>e dance até a poeira fugir.</p>
          <p>Sirva ainda quente.<br>Não guarde para depois:<br>dia bom não vai à geladeira.</p>
        </div>`,
      perguntas:[
        { habilidade:'finalidade',
          enunciado:'Esse poema foi construído imitando a estrutura de qual outro gênero?',
          opcoes:[
            'Uma receita culinária',
            'Uma notícia de jornal',
            'Um verbete de dicionário',
            'Um regulamento de concurso'
          ], correta:0,
          comentario:'Ingredientes ("junte duas horas de sol"), modo de preparo ("misture devagar") e até a hora de servir: o poema pega a forma da receita para falar de outra coisa. Misturar gêneros assim é um recurso comum na poesia.' },
        { habilidade:'vocabulario',
          enunciado:'O verso "dia bom não vai à geladeira" significa que:',
          opcoes:[
            'um dia bom precisa ser aproveitado na hora, não dá para deixar guardado',
            'comidas quentes estragam quando são colocadas na geladeira',
            'é melhor passar os dias bons dentro de casa, na cozinha',
            'todo dia bom termina mais cedo do que a gente gostaria'
          ], correta:0,
          comentario:'A receita continua até o fim: guardar na geladeira é o que se faz com sobra de comida. O poema diz que com um dia bom isso não funciona, ou seja, é para viver agora.' },
        { habilidade:'recursos',
          enunciado:'O uso de verbos como "pegue", "junte", "misture" e "sirva" tem o efeito de:',
          opcoes:[
            'falar diretamente com o leitor, dando instruções como faria uma receita',
            'contar uma história que aconteceu no passado com o eu lírico',
            'descrever com detalhes a aparência de um prato de comida',
            'indicar que o poema foi escrito por mais de uma pessoa'
          ], correta:0,
          comentario:'Esses verbos estão no modo que dá ordem ou instrução. É o mesmo jeito de falar das receitas, e é ele que faz o leitor sentir que está sendo ensinado a preparar o próprio dia.' }
      ]
    }
  ],

  // -------------------------------------------------------------------- crônica
  cronica: [
    {
      genero:'cronica', generoLabel:'Crônica', icone:'✒️',
      titulo:'O ônibus das 6h40',
      fonte:FONTE_PADRAO,
      corpo:[
        'Todo dia eu pego o mesmo ônibus, o das 6h40, e todo dia encontro as mesmas pessoas. A gente nunca conversou.',
        'Tem o homem de jaleco que dorme em pé sem nunca perder o equilíbrio. Tem a moça que estuda pela janela, repetindo palavras em inglês que só ela escuta. E tem a senhora do banco da frente, que carrega uma sacola de pães quentes e enche o ônibus inteiro de cheiro de padaria.',
        'Ontem ela não estava. O banco da frente ficou ali, vazio, e eu percebi que o ônibus tinha ficado mais silencioso, embora ninguém naquele ônibus costume falar nada.',
        'Hoje ela voltou. Trouxe a sacola, sentou no mesmo lugar e ninguém disse nada, como sempre. Mas quando o ônibus arrancou, o homem de jaleco abriu um olho, viu a sacola e voltou a dormir com uma cara de quem chegou em casa.',
        'Foi aí que eu entendi: a gente convive muito mais do que imagina com quem nunca cumprimentou.'
      ],
      perguntas:[
        { habilidade:'coesao',
          enunciado:'No trecho "Ontem ela não estava", a palavra "ela" se refere:',
          opcoes:[
            'à senhora que carrega a sacola de pães',
            'à moça que estuda inglês pela janela',
            'à padaria que fica perto do ponto de ônibus',
            'à sacola de pães quentes'
          ], correta:0,
          comentario:'Palavras como "ela" retomam algo que já apareceu antes. A última pessoa citada no parágrafo anterior é a senhora do banco da frente, e é a ausência dela que deixa o banco vazio no parágrafo seguinte.' },
        { habilidade:'inferir',
          enunciado:'O homem de jaleco abre um olho, vê a sacola e volta a dormir "com uma cara de quem chegou em casa". Esse detalhe sugere que:',
          opcoes:[
            'a presença da senhora dava a ele uma sensação de conforto e normalidade',
            'ele estava com muita fome e queria comprar um dos pães',
            'ele ficou incomodado com o cheiro forte de padaria no ônibus',
            'ele percebeu que tinha entrado no ônibus errado naquele dia'
          ], correta:0,
          comentario:'"Chegar em casa" é uma comparação: não é sobre comida nem sobre pão, é sobre a sensação de que tudo está no lugar de novo. O detalhe confirma a ideia que o narrador vinha construindo.' },
        { habilidade:'tema',
          enunciado:'A crônica fala principalmente sobre:',
          opcoes:[
            'os laços invisíveis que se formam entre pessoas que nunca conversaram',
            'a dificuldade de acordar cedo para trabalhar todos os dias',
            'os problemas do transporte público na cidade grande',
            'a importância de comprar pão fresco logo de manhã'
          ], correta:0,
          comentario:'O texto termina com a conclusão do narrador: "a gente convive muito mais do que imagina com quem nunca cumprimentou". Todo o resto, o ônibus, os pães, o sono, serve para chegar nessa ideia.' }
      ]
    },
    {
      genero:'cronica', generoLabel:'Crônica', icone:'✒️',
      titulo:'A vizinha do 42',
      fonte:FONTE_PADRAO,
      corpo:[
        'A vizinha do 42 tem oitenta e dois anos e um método: quando precisa de alguma coisa, escreve num papelzinho e prende na porta do elevador com fita crepe.',
        '"Se alguém for ao mercado, preciso de fermento." "Quem tiver uma escada, meu relógio de parede parou às três." "Alguém sabe o nome do pássaro que canta aqui de manhã?"',
        'No começo, os bilhetes me irritavam. Achava esquisito pedir coisas a estranhos daquele jeito, como se o prédio fosse uma vila de interior e não um edifício onde ninguém se olha no elevador.',
        'Um dia, o relógio dela voltou a andar. Ninguém nunca disse quem tinha subido com a escada. Na semana seguinte, apareceu na porta um bilhete que não era dela: "Alguém tem uma agulha de costura?". Depois outro, e outro.',
        'Hoje a porta do elevador é um mural. A vizinha do 42 não pediu licença para mudar o prédio: ela só começou.'
      ],
      perguntas:[
        { habilidade:'inferir',
          enunciado:'No começo, o narrador achava os bilhetes esquisitos porque:',
          opcoes:[
            'não é comum pedir ajuda a vizinhos que nem se olham no elevador',
            'os papéis atrapalhavam a porta do elevador de fechar direito',
            'ele não gostava da vizinha do 42 desde que ela se mudou',
            'os pedidos dela envolviam objetos muito caros'
          ], correta:0,
          comentario:'A explicação está na comparação que ele mesmo faz: uma vila de interior contra "um edifício onde ninguém se olha no elevador". O estranhamento vem do lugar, não da vizinha.' },
        { habilidade:'vocabulario',
          enunciado:'A frase "Hoje a porta do elevador é um mural" quer dizer que:',
          opcoes:[
            'muitas pessoas do prédio passaram a deixar bilhetes ali',
            'a porta do elevador foi pintada com um desenho grande',
            'a vizinha do 42 colou um quadro na porta do elevador',
            'o síndico proibiu que colassem qualquer papel na porta'
          ], correta:0,
          comentario:'Mural é o painel onde muita gente afixa recados. Chamar a porta de mural é um jeito curto de dizer que o hábito de uma pessoa virou hábito do prédio inteiro.' },
        { habilidade:'tema',
          enunciado:'A frase final ("ela não pediu licença para mudar o prédio: ela só começou") mostra que:',
          opcoes:[
            'uma atitude simples de uma pessoa pode mudar o comportamento de um grupo',
            'é preciso pedir autorização ao síndico antes de colar avisos',
            'a vizinha do 42 gosta de desobedecer às regras do condomínio',
            'os moradores do prédio se conheciam muito bem desde o início'
          ], correta:0,
          comentario:'Ela não fez campanha nem convenceu ninguém: começou, e os outros foram atrás. A crônica inteira caminha para essa ideia, que aparece condensada na última frase.' }
      ]
    }
  ],

  // -------------------------------------------------------- infográfico e dados
  dados: [
    {
      genero:'infografico', generoLabel:'Infográfico', icone:'📊',
      titulo:'Quanto tempo o lixo demora para desaparecer',
      fonte:FONTE_PADRAO,
      html:`
        <div class="infografico">
          <p class="info-chamada">O que você joga fora hoje ainda vai estar aqui quando?</p>
          <div class="info-linha"><span class="info-item">📄 Papel</span><span class="info-valor">3 a 6 meses</span></div>
          <div class="info-linha"><span class="info-item">🚬 Ponta de cigarro</span><span class="info-valor">5 anos</span></div>
          <div class="info-linha"><span class="info-item">🥫 Lata de alumínio</span><span class="info-valor">200 anos</span></div>
          <div class="info-linha"><span class="info-item">🧴 Garrafa plástica</span><span class="info-valor">450 anos</span></div>
          <div class="info-linha"><span class="info-item">🫙 Vidro</span><span class="info-valor">mais de 4.000 anos</span></div>
          <p class="info-fecho">Uma garrafa que você usa por 5 minutos fica 450 anos no planeta.</p>
        </div>`,
      perguntas:[
        { habilidade:'recursos',
          enunciado:'Comparando os dados apresentados, a garrafa plástica demora para desaparecer:',
          opcoes:[
            'mais que o dobro do tempo de uma lata de alumínio',
            'menos da metade do tempo de uma lata de alumínio',
            'exatamente o mesmo tempo que o vidro',
            'menos tempo que uma ponta de cigarro'
          ], correta:0,
          comentario:'A lata leva 200 anos e a garrafa, 450. O dobro de 200 seria 400, e 450 passa disso. Em infográfico, comparar dois números lado a lado costuma valer mais que decorar cada um deles.' },
        { habilidade:'finalidade',
          enunciado:'O objetivo principal desse material é:',
          opcoes:[
            'convencer o leitor a repensar o que joga fora',
            'ensinar como o vidro e o alumínio são fabricados',
            'informar o preço de venda dos materiais recicláveis',
            'contar a história do primeiro aterro sanitário do país'
          ], correta:0,
          comentario:'O material não se limita a mostrar números: escolhe objetos do dia a dia, ordena do que dura menos para o que dura mais e fecha com uma frase de impacto. Tudo isso mira uma mudança de atitude do leitor.' },
        { habilidade:'inferir',
          enunciado:'A frase final ("Uma garrafa que você usa por 5 minutos fica 450 anos no planeta") causa impacto porque:',
          opcoes:[
            'contrapõe um tempo de uso muito curto a um tempo de permanência enorme',
            'apresenta um dado novo que não estava na lista acima',
            'explica ao leitor como a garrafa plástica é reciclada',
            'indica quantas garrafas cada pessoa usa por ano'
          ], correta:0,
          comentario:'O número 450 já tinha aparecido na lista. O que a frase acrescenta é o contraste: 5 minutos de um lado, 450 anos do outro. É a comparação, e não o dado, que produz o efeito.' }
      ]
    },
    {
      genero:'infografico', generoLabel:'Infográfico', icone:'📊',
      titulo:'Onde a água some na sua casa',
      fonte:FONTE_PADRAO,
      html:`
        <div class="infografico">
          <p class="info-chamada">De cada 100 litros usados em uma casa, para onde vão?</p>
          <div class="info-linha"><span class="info-item">🚽 Descarga</span><span class="info-valor">29%</span></div>
          <div class="info-linha"><span class="info-item">🚿 Chuveiro</span><span class="info-valor">28%</span></div>
          <div class="info-linha"><span class="info-item">🚰 Torneiras</span><span class="info-valor">22%</span></div>
          <div class="info-linha"><span class="info-item">🧺 Máquina de lavar</span><span class="info-valor">14%</span></div>
          <div class="info-linha"><span class="info-item">🧹 Outros usos</span><span class="info-valor">7%</span></div>
          <p class="info-fecho">Um banho de 15 minutos gasta cerca de 135 litros. Reduzir para 5 minutos economiza 90 litros por dia.</p>
        </div>`,
      perguntas:[
        { habilidade:'recursos',
          enunciado:'Somados, descarga e chuveiro representam:',
          opcoes:[
            'mais da metade da água usada na casa',
            'menos de um terço da água usada na casa',
            'exatamente um quarto da água usada na casa',
            'toda a água usada na casa'
          ], correta:0,
          comentario:'29% mais 28% dá 57%, e metade de 100% é 50%. Por isso, "mais da metade". Em questões com porcentagem, uma soma rápida costuma resolver.' },
        { habilidade:'inferir',
          enunciado:'Considerando apenas os dados do infográfico, a mudança que mais economizaria água seria:',
          opcoes:[
            'diminuir o tempo do banho, já que o chuveiro é um dos dois maiores gastos',
            'trocar a máquina de lavar, que é o maior gasto da casa',
            'fechar a torneira, que sozinha representa metade do consumo',
            'cortar os "outros usos", que somam a maior parte do total'
          ], correta:0,
          comentario:'As três alternativas erradas descrevem mal os dados: a máquina é 14%, a torneira é 22% (não metade) e "outros usos" é o menor de todos, 7%. O chuveiro, com 28%, é de fato um dos dois maiores.' },
        { habilidade:'finalidade',
          enunciado:'A frase sobre o banho de 15 minutos foi incluída para:',
          opcoes:[
            'transformar as porcentagens em uma quantidade concreta, que dá para imaginar',
            'informar qual é o tempo de banho recomendado pelos médicos',
            'mostrar que a porcentagem do chuveiro estava calculada errada',
            'convencer o leitor a trocar o chuveiro por um modelo novo'
          ], correta:0,
          comentario:'Porcentagem é abstrata; litro é fácil de visualizar. A frase traduz o 28% do chuveiro em 135 litros e mostra quanto se ganha mudando um hábito, o que torna o dado mais convincente.' }
      ]
    }
  ],

  // ------------------------------------------------------------ texto de opinião
  opiniao: [
    {
      genero:'carta', generoLabel:'Carta do leitor', icone:'✉️',
      titulo:'Sobre a proibição do celular nas aulas',
      fonte:FONTE_PADRAO,
      html:`
        <div class="carta">
          <p class="carta-secao">Seção Cartas · Jornal da Escola</p>
          <p>Sou aluna do 7º ano e li a matéria da edição passada sobre a proibição do celular nas aulas. Discordo em parte.</p>
          <p>Entendo o argumento de que o aparelho tira a atenção: eu mesma já perdi explicação inteira por causa de uma notificação. No entanto, proibir sem ensinar não resolve. Quando eu sair da escola, o celular vai continuar no meu bolso, e ninguém vai recolher ele por mim.</p>
          <p>Minha proposta é outra: que a escola use uma aula por mês para ensinar a usar o celular a favor dos estudos, pesquisar sem cair em notícia falsa, organizar prazos, desligar notificação na hora certa.</p>
          <p>Proibir é fácil. Ensinar dá trabalho, mas dura mais.</p>
          <p class="carta-assinatura">Helena, 7º ano B</p>
        </div>`,
      perguntas:[
        { habilidade:'tema',
          enunciado:'Qual é a posição defendida pela autora da carta?',
          opcoes:[
            'A escola deveria ensinar a usar bem o celular, em vez de apenas proibir',
            'O celular deve ser proibido em todos os espaços da escola',
            'O celular não atrapalha em nada a atenção dos alunos',
            'Os alunos deveriam poder usar o celular durante as provas'
          ], correta:0,
          comentario:'Ela diz logo no início que discorda "em parte", e no terceiro parágrafo apresenta a proposta: uma aula por mês para aprender a usar o aparelho. Note que ela não nega que o celular distraia.' },
        { habilidade:'argumentacao',
          enunciado:'Ao escrever "Entendo o argumento de que o aparelho tira a atenção... No entanto, proibir sem ensinar não resolve", a autora:',
          opcoes:[
            'reconhece um ponto do outro lado antes de apresentar a discordância dela',
            'muda de assunto para não precisar responder à crítica',
            'concorda totalmente com a proibição defendida na matéria',
            'repete o mesmo argumento da matéria com outras palavras'
          ], correta:0,
          comentario:'Essa é uma estratégia comum em textos de opinião: dar razão ao outro lado num ponto e, com um "no entanto", virar para a própria tese. Isso dá credibilidade a quem escreve.' },
        { habilidade:'opiniao',
          enunciado:'Qual dos trechos abaixo apresenta um FATO, e não uma opinião da autora?',
          opcoes:[
            '"Sou aluna do 7º ano e li a matéria da edição passada"',
            '"Proibir é fácil"',
            '"Ensinar dá trabalho, mas dura mais"',
            '"proibir sem ensinar não resolve"'
          ], correta:0,
          comentario:'A primeira alternativa informa quem ela é e o que leu: dá para verificar. As outras três são avaliações dela sobre proibir e ensinar, ou seja, o que ela pensa sobre o assunto.' }
      ]
    },
    {
      genero:'artigo', generoLabel:'Artigo de opinião', icone:'🗣️',
      titulo:'Quinze minutos não são um recreio',
      fonte:FONTE_PADRAO,
      html:`
        <div class="carta">
          <p class="carta-secao">Opinião · Jornal da Escola</p>
          <p>O recreio da nossa escola dura 15 minutos. Parece pouco? É pouco.</p>
          <p>Nesses 15 minutos, o aluno precisa sair da sala, ir ao banheiro, pegar a fila do lanche, comer e ainda tentar jogar alguma coisa. Na prática, dá tempo de fazer duas dessas cinco coisas.</p>
          <p>Alguns professores dizem que aumentar o recreio significa perder conteúdo. É verdade que o tempo de aula é limitado. Ainda assim, estudos sobre aprendizagem mostram que pausas maiores melhoram a concentração na aula seguinte, ou seja, o tempo perdido pode voltar em forma de atenção.</p>
          <p>Não estamos pedindo uma hora. Estamos pedindo cinco minutos. Cinco minutos que, para quem está na fila do lanche, valem muito mais do que parecem.</p>
          <p class="carta-assinatura">Comissão do Grêmio Estudantil</p>
        </div>`,
      perguntas:[
        { habilidade:'argumentacao',
          enunciado:'Qual é o principal argumento usado no terceiro parágrafo?',
          opcoes:[
            'Pausas maiores podem melhorar a concentração na aula seguinte',
            'Os alunos não gostam da comida servida no lanche',
            'Os professores também precisam descansar durante o dia',
            'O banheiro da escola fica muito longe das salas de aula'
          ], correta:0,
          comentario:'O parágrafo primeiro admite a objeção dos professores (perder conteúdo) e depois responde a ela com a ideia de que a pausa devolve o tempo em forma de atenção. É essa resposta que sustenta a proposta.' },
        { habilidade:'inferir',
          enunciado:'Ao escrever "Não estamos pedindo uma hora. Estamos pedindo cinco minutos", os autores querem:',
          opcoes:[
            'mostrar que o pedido é pequeno e razoável, e por isso fácil de aceitar',
            'reclamar que a escola nunca aceita nenhuma proposta dos alunos',
            'comparar o recreio da escola com o de outras escolas da região',
            'avisar que o horário do recreio já foi alterado pela direção'
          ], correta:0,
          comentario:'A frase contrapõe um pedido exagerado, que ninguém fez, a um pedido modesto. É uma forma de antecipar a reação de quem lê e mostrar que a proposta é pequena perto do benefício.' },
        { habilidade:'recursos',
          enunciado:'A pergunta "Parece pouco?", logo no primeiro parágrafo, serve para:',
          opcoes:[
            'chamar o leitor para a discussão e já emendar a resposta que o texto defende',
            'indicar que os autores ainda não sabem qual é a resposta certa',
            'pedir que o leitor escreva ao jornal respondendo à pergunta',
            'mostrar que os autores têm dúvidas sobre a duração do recreio'
          ], correta:0,
          comentario:'É uma pergunta que já vem com resposta colada: "É pouco." Quem escreve não espera resposta do leitor, usa a pergunta para puxá-lo para dentro do texto e afirmar a própria posição.' }
      ]
    }
  ],

  // ------------------------------------------------------- textos de consulta
  consulta: [
    {
      genero:'verbete', generoLabel:'Verbete de dicionário', icone:'📚',
      titulo:'O que quer dizer "raiz"?',
      fonte:FONTE_PADRAO,
      html:`
        <div class="verbete">
          <p class="verbete-cabeca">ra·iz <span class="verbete-classe">substantivo feminino</span></p>
          <p class="verbete-acepcao"><strong>1.</strong> Parte da planta que cresce para baixo, fixa no solo e absorve água e nutrientes. <em>A raiz do ipê é profunda.</em></p>
          <p class="verbete-acepcao"><strong>2.</strong> Origem ou causa de alguma coisa. <em>É preciso atacar a raiz do problema.</em></p>
          <p class="verbete-acepcao"><strong>3.</strong> <span class="verbete-marca">Matemática.</span> Número que, multiplicado por ele mesmo certo número de vezes, resulta em outro número. <em>A raiz quadrada de 81 é 9.</em></p>
          <p class="verbete-acepcao"><strong>4.</strong> Ligação forte com um lugar, uma família ou uma cultura. <em>Ele nunca esqueceu suas raízes.</em></p>
        </div>`,
      perguntas:[
        { habilidade:'vocabulario',
          enunciado:'Na frase "Depois de vinte anos morando fora, ele voltou para a cidade onde estão as suas raízes", a palavra foi usada no sentido do item:',
          opcoes:[
            '4 — ligação forte com um lugar, uma família ou uma cultura',
            '1 — parte da planta que fica fixa no solo',
            '2 — origem ou causa de alguma coisa',
            '3 — o sentido usado na Matemática'
          ], correta:0,
          comentario:'A frase fala de alguém que volta para a cidade de origem, e não de plantas nem de números. O item 4 é o único que trata de vínculo com um lugar. Num verbete, o contexto da frase é que decide a acepção.' },
        { habilidade:'finalidade',
          enunciado:'Para que serve um verbete de dicionário como esse?',
          opcoes:[
            'Apresentar os diferentes sentidos que uma mesma palavra pode ter',
            'Contar a história de como a palavra foi criada',
            'Convencer o leitor a usar mais essa palavra ao escrever',
            'Listar todas as palavras parecidas com essa'
          ], correta:0,
          comentario:'O verbete numera quatro sentidos diferentes de "raiz", cada um com um exemplo. Ele não conta história nem tenta convencer de nada: organiza significados para quem precisa consultar.' },
        { habilidade:'recursos',
          enunciado:'As frases em itálico depois de cada significado ("A raiz do ipê é profunda") servem para:',
          opcoes:[
            'mostrar a palavra usada em uma frase, para deixar o sentido mais claro',
            'indicar que aquela frase foi escrita por um autor famoso',
            'avisar que aquele significado caiu em desuso',
            'apresentar outras palavras derivadas de "raiz"'
          ], correta:0,
          comentario:'São exemplos de uso. O itálico separa o exemplo da definição, ajudando o leitor a ver a palavra funcionando numa frase de verdade. Isso é padrão em dicionários.' }
      ]
    },
    {
      genero:'regulamento', generoLabel:'Regulamento', icone:'📋',
      titulo:'3º Concurso de Cartas da Escola',
      fonte:FONTE_PADRAO,
      html:`
        <div class="regulamento">
          <p class="regulamento-titulo">LEIA COM ATENÇÃO ANTES DE SE INSCREVER</p>
          <ol class="regulamento-lista">
            <li>Podem participar estudantes do 6º ao 9º ano, matriculados nesta escola.</li>
            <li>Cada estudante pode inscrever uma única carta, escrita à mão ou digitada, com no máximo 30 linhas.</li>
            <li>O tema deste ano é "Uma carta para quem vai estudar aqui em 2030".</li>
            <li>As inscrições vão de 1º a 20 de setembro, na secretaria, das 8h às 16h.</li>
            <li>Textos copiados da internet ou de outro autor serão desclassificados.</li>
            <li>Os três primeiros colocados terão a carta publicada no jornal da escola e receberão um livro autografado.</li>
            <li>A comissão julgadora é formada por dois professores e um ex-aluno, e suas decisões são finais.</li>
          </ol>
        </div>`,
      perguntas:[
        { habilidade:'localizar',
          enunciado:'Um aluno do 9º ano entregou duas cartas digitadas, de 25 linhas cada, no dia 18 de setembro. De acordo com o regulamento, ele:',
          opcoes:[
            'está fora das regras, porque cada estudante pode inscrever apenas uma carta',
            'está dentro das regras, porque entregou dentro do prazo de inscrição',
            'está fora das regras, porque as cartas passaram do limite de linhas',
            'está fora das regras, porque alunos do 9º ano não podem participar'
          ], correta:0,
          comentario:'Vale conferir regra por regra: o 9º ano pode participar (item 1), 25 linhas está dentro do limite de 30 (item 2) e o dia 18 está dentro do prazo (item 4). O que ele descumpriu foi o "uma única carta" do item 2.' },
        { habilidade:'finalidade',
          enunciado:'A finalidade principal desse texto é:',
          opcoes:[
            'estabelecer as regras que organizam a participação no concurso',
            'convencer os alunos de que escrever cartas é importante',
            'contar como foram as duas edições anteriores do concurso',
            'ensinar passo a passo como se escreve uma carta'
          ], correta:0,
          comentario:'O texto é uma lista numerada de condições: quem pode, o que entregar, até quando, o que desclassifica e quem julga. Regulamento serve para isso, organizar e evitar dúvida na hora de decidir.' },
        { habilidade:'inferir',
          enunciado:'A regra 5 ("Textos copiados da internet ou de outro autor serão desclassificados") existe principalmente para:',
          opcoes:[
            'garantir que os textos avaliados sejam mesmo de autoria dos participantes',
            'impedir que os alunos usem a internet para pesquisar o tema',
            'diminuir o número de inscritos no concurso deste ano',
            'obrigar todos os participantes a escreverem à mão'
          ], correta:0,
          comentario:'Um concurso premia quem escreve melhor. Se um texto copiado pudesse vencer, a disputa perderia o sentido. A regra protege a autoria, e não proíbe pesquisar nem obriga a escrever à mão, o que o item 2 até permite.' }
      ]
    }
  ]
};

// Estrutura fixa da prova: um texto sorteado de cada grupo, sempre somando 20 questões.
const BLUEPRINT_PROVA = [
  { pool:'reportagem', questoes:3 },
  { pool:'tirinha',    questoes:2 },
  { pool:'poema',      questoes:3 },
  { pool:'cronica',    questoes:3 },
  { pool:'dados',      questoes:3 },
  { pool:'opiniao',    questoes:3 },
  { pool:'consulta',   questoes:3 }
];

const TOTAL_PROVA = BLUEPRINT_PROVA.reduce((soma, item) => soma + item.questoes, 0);
