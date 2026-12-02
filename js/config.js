/* ==========================================================================
   AGROVET INDIANÓPOLIS — CONFIGURAÇÃO DO SITE
   --------------------------------------------------------------------------
   Tudo que aparece no site (textos, preços, vagas, WhatsApp, simulador) está
   neste arquivo. Os valores marcados com  ⚠ CONFIRMAR  são exemplos: troque
   pelos dados reais antes de publicar.
   Dica: nos textos, <em>palavra</em> vira a palavra turquesa nos títulos.
   ========================================================================== */

window.SITE = {

  /* ---------- EMPRESA ---------- */
  empresa: {
    nome: 'Agrovet Indianópolis',
    cidade: 'Indianópolis',          // ⚠ CONFIRMAR
    uf: 'MG',                        // ⚠ CONFIRMAR
    clube: 'Clube Pet Agrovet',      // ⚠ CONFIRMAR: nome do clube
    whatsapp: '5534999990000',       // ⚠ CONFIRMAR: só números, com 55 + DDD
    whatsappExibido: '(34) 99999-0000',
    instagram: '@agrovetindianopolis',                         // ⚠ CONFIRMAR
    instagramUrl: 'https://instagram.com/agrovetindianopolis', // ⚠ CONFIRMAR
    endereco: 'Rua Exemplo, 123 - Centro, Indianópolis/MG',    // ⚠ CONFIRMAR
    mapaBusca: 'Agrovet Indianópolis',                         // texto que o Google Maps pesquisa
    horarios: [                                                // ⚠ CONFIRMAR
      ['Segunda a sexta', '8h às 18h'],
      ['Sábado', '8h às 12h'],
      ['Domingo', 'Fechado'],
    ],
  },

  /* ---------- VAGAS DE SÓCIO FUNDADOR ---------- */
  vagas: {
    total: 100,   // ⚠ CONFIRMAR
    restam: 37,   // ⚠ CONFIRMAR: atualize sempre que entrar um assinante
    brinde: 'Kit Fundador: caneca, ecobag e 1 banho de boas-vindas', // ⚠ CONFIRMAR [BRINDE]
  },

  /* ---------- MENSAGEM DO WHATSAPP ---------- */
  // {plano} vira o nome do plano e {clube} o nome do clube
  mensagemPlano: 'Olá! Quero assinar o plano {plano} do {clube}.',
  mensagemGeral: 'Olá! Quero ser Sócio Fundador do {clube}.',

  /* ---------- PLANOS ---------- */
  // preco = mensalidade | avulso = quanto custaria pagar tudo separado
  // banhos = banhos incluídos por mês (usado no simulador)
  planos: [
    {
      nome: 'Bem-Estar',
      preco: 79.9,        // ⚠ CONFIRMAR
      avulso: 130,        // ⚠ CONFIRMAR
      banhos: 2,
      destaque: false,
      beneficios: [     // ⚠ CONFIRMAR todos os benefícios
        '2 banhos por mês',
        '1 consulta clínica por ano',
        '10% de desconto na loja',
        'Lembretes de vacina e banho no WhatsApp',
      ],
    },
    {
      nome: 'Cuidado Total',
      preco: 139.9,       // ⚠ CONFIRMAR
      avulso: 270,        // ⚠ CONFIRMAR
      banhos: 4,
      destaque: true,
      beneficios: [
        '4 banhos por mês',
        '2 consultas clínicas por ano',
        'Vacinas anuais com desconto',
        '15% de desconto na loja',
        'Prioridade na agenda',
        'Histórico de saúde do pet',
      ],
    },
    {
      nome: 'Super Pet',
      preco: 219.9,       // ⚠ CONFIRMAR
      avulso: 440,        // ⚠ CONFIRMAR
      banhos: 6,
      destaque: false,
      beneficios: [
        '6 banhos por mês + tosa higiênica',
        '2 diárias de creche por mês',
        'Consultas clínicas ilimitadas',
        'Vacinas anuais incluídas',
        '20% de desconto na loja e no hotel',
        'Prioridade máxima na agenda',
      ],
    },
  ],

  /* ---------- SIMULADOR DE ECONOMIA ---------- */
  simulador: {
    // preço do banho avulso por porte
    precoBanho: { P: 45, M: 60, G: 80 },           // ⚠ CONFIRMAR
    // acréscimo mensal no plano conforme o porte
    acrescimoPorte: { P: 0, M: 10, G: 20 },          // ⚠ CONFIRMAR
    // desconto no banho extra (acima dos banhos do plano)
    descontoBanhoExtra: 0.15,                        // 15%
    maxBanhos: 8,
    portes: [
      { id: 'P', nome: 'Pequeno', dica: 'até 10 kg' },
      { id: 'M', nome: 'Médio', dica: '10 a 25 kg' },
      { id: 'G', nome: 'Grande', dica: 'mais de 25 kg' },
    ],
  },

  /* ---------- TEXTOS DAS SEÇÕES ---------- */
  textos: {
    meta: {
      titulo: 'Clube de assinatura pet em Indianópolis/MG | Agrovet Indianópolis',
      descricao: 'Banho, consultas, vacinas, creche e descontos num só plano com valor fixo por mês. Conheça o clube de assinatura pet da Agrovet Indianópolis e seja Sócio Fundador.',
    },

    hero: {
      titulo: 'SEU PET CUIDADO O <em>ANO INTEIRO</em>',
      sub: 'Banho, consultas, vacinas, creche e descontos num só plano, com valor fixo por mês.',
      botao: 'Quero ser Sócio Fundador',
      selo: 'Restam {restam} vagas de fundador',
      legendaTommy: 'Tommy, nosso garoto-propaganda',
    },

    manifesto: {
      titulo: 'AQUI SEU PET TEM <em>TUDO</em> NUM LUGAR SÓ',
      texto: 'Clínica veterinária, centro cirúrgico, banho e tosa, creche, hotel e agropecuária. Tudo no mesmo endereço, com gente que ama bicho de verdade.',
      etiquetas: ['Clínica', 'Loja', 'Creche'],
    },

    como: {
      titulo: 'COMO <em>FUNCIONA</em>',
      passos: [
        { t: 'Escolha o plano', d: 'Veja os três planos e fique com o que combina com o seu pet.' },
        { t: 'Pague um valor fixo', d: 'Uma mensalidade que cabe no bolso, sem susto no fim do mês.' },
        { t: 'Use e economize', d: 'Agende banhos e consultas pelo WhatsApp e pague menos do que no avulso.' },
      ],
    },

    dia: {
      titulo: 'UM DIA NA <em>AGROVET</em>',
      // hora = relógio da cena | foto = nome da imagem em imagens/banco
      cenas: [
        { hora: '08:30', t: 'Chegada', d: 'Rabinho abanando já na porta. Aqui todo mundo sabe o nome dele.', foto: 'chegada-dalmata', pos: '50% 40%' },
        { hora: '09:30', t: 'Banho e tosa', d: 'Espuma, carinho e cheirinho de pet feliz.', foto: 'banho-espuma', pos: '50% 35%' },
        { hora: '11:00', t: 'Brincadeira na creche', d: 'Correria boa com a turma, vigiada de perto.', foto: 'creche-brincando', pos: '50% 40%' },
        { hora: '15:00', t: 'Check-up na clínica', d: 'Vacina em dia e olhar de quem entende de bicho.', foto: 'vet-exame', pos: '50% 55%' },
        { hora: '17:30', t: 'Volta pra casa feliz', d: 'Limpinho, cuidado e pronto pra dormir no colo.', foto: 'tutora-abraco', pos: '50% 40%' },
      ],
    },

    porque: {
      titulo: 'POR QUE <em>ASSINAR</em>',
      economiaMax: null, // null = calcula sozinho pelos planos (maior economia). Ou digite um número, ex.: 40
      cards: [
        { icone: 'moeda', t: 'Economia de até {economiaMax}%', d: 'Quem assina paga bem menos do que pagaria em cada serviço separado.' },
        { icone: 'casa', t: 'Tudo num lugar só', d: 'Clínica, banho, creche, hotel e loja no mesmo endereço.' },
        { icone: 'relogio', t: 'Prioridade na agenda', d: 'Assinante tem horário garantido, mesmo na correria.' },
        { icone: 'sino', t: 'Lembretes no WhatsApp', d: 'A gente avisa a hora da vacina e do banho. Você não esquece mais.' },
        { icone: 'coracao', t: 'Histórico de saúde', d: 'Vacinas, consultas e exames do seu pet guardados em um só lugar.' },
      ],
    },

    planos: {
      titulo: 'ESCOLHA O PLANO DO <em>SEU PET</em>',
      sub: 'Valor fixo por mês. Sem taxa de adesão.', // ⚠ CONFIRMAR
      selo: 'MAIS ESCOLHIDO',
      botao: 'Quero este plano',
      dica: 'Deslize para ver os planos',
    },

    sim: {
      titulo: 'QUANTO VOCÊ <em>ECONOMIZA?</em>',
      sub: 'Conte quantos banhos seu pet toma por mês e veja a diferença.',
      porte: 'Porte do pet',
      banhos: 'Banhos por mês',
      hoje: 'Você gasta hoje',
      noPlano: 'No plano {plano} você paga',
      economia: 'Você economiza',
      porAno: 'por ano',
      semBanho: 'Com poucos banhos, o ganho do plano está nas consultas, vacinas e descontos.',
      notaBanhos: 'Conta só com os banhos. Consultas, vacinas e descontos na loja aumentam a economia.',
      botao: 'Quero o plano {plano}',
      aviso: 'Simulação estimada com base nos valores atuais. Consulte condições.',
    },

    fundador: {
      titulo: 'SEJA <em>SÓCIO FUNDADOR</em>',
      texto: 'Os primeiros {total} assinantes têm o preço <b>congelado para sempre</b>. Mesmo que a mensalidade suba, a sua continua igual.',
      brindeRotulo: 'Brinde de boas-vindas',
      contador: 'vagas restantes',
      preenchidas: '{preenchidas} de {total} vagas já preenchidas',
      botao: 'Garantir minha vaga',
    },

    historia: {
      titulo: 'CONHEÇA NOSSA <em>HISTÓRIA</em>',
      // ⚠ CONFIRMAR [TEXTO]
      texto: [
        'A Agrovet Indianópolis nasceu do amor por bicho e da vontade de cuidar bem de quem faz parte da família.',
        'Hoje reunimos clínica, centro cirúrgico, banho e tosa, creche, hotel e agropecuária num só lugar, sempre com atendimento próximo e honesto.',
      ],
      numeros: [   // ⚠ CONFIRMAR
        { n: 15, sufixo: '', rotulo: 'anos de história' },
        { n: 12000, sufixo: '+', rotulo: 'pets atendidos' },
        { n: 6, sufixo: '', rotulo: 'serviços num só lugar' },
      ],
    },

    depoimentos: {
      titulo: 'QUEM ASSINA, <em>AMA</em>',
      // ⚠ CONFIRMAR: troque por depoimentos reais e autorizados (foto = imagem em imagens/banco)
      itens: [
        { foto: 'filhote-closeup', pet: 'Nome do pet', tutor: 'Nome do tutor', frase: 'Espaço para o depoimento de um tutor real. Edite em js/config.js.' },
        { foto: 'gato-tigrado', pet: 'Nome do pet', tutor: 'Nome da tutora', frase: 'Espaço para o depoimento de um tutor real. Edite em js/config.js.' },
        { foto: 'tutora-shihtzu', pet: 'Nome do pet', tutor: 'Nome da tutora', frase: 'Espaço para o depoimento de um tutor real. Edite em js/config.js.' },
      ],
    },

    estrutura: {
      titulo: 'NOSSA <em>ESTRUTURA</em>',
      sub: 'Tudo que seu pet precisa, do banho à cirurgia.',
      itens: [
        { t: 'Clínica veterinária', d: 'Consultas, vacinas e exames.', foto: 'vet-sentado', pos: '50% 40%' },
        { t: 'Centro cirúrgico', d: 'Cirurgias com segurança e equipe preparada.', foto: 'vet-mesa', pos: '50% 50%' },
        { t: 'Banho e tosa', d: 'Cuidado com a pele, o pelo e o humor.', foto: 'banho-toalha', pos: '50% 40%' },
        { t: 'Creche', d: 'Diversão e socialização enquanto você trabalha.', foto: 'creche-grupo', pos: '50% 50%' },
        { t: 'Hotel', d: 'Hospedagem confortável quando você viaja.', foto: 'hotel-cama', pos: '50% 50%' },
        { t: 'Loja e agropecuária', d: 'Rações, acessórios e tudo para o dia a dia.', foto: 'loja-brinquedo', pos: '50% 45%' },
      ],
    },

    faq: {
      titulo: 'PERGUNTAS <em>FREQUENTES</em>',
      // ⚠ CONFIRMAR [RESPOSTAS]: ajuste conforme as regras reais do clube
      itens: [
        { q: 'Tem fidelidade?', a: 'Não. Você assina por mês e pode cancelar quando quiser, sem multa.' },
        { q: 'Como faço para cancelar?', a: 'É só avisar pelo WhatsApp. O cancelamento vale a partir do próximo ciclo de cobrança.' },
        { q: 'E se eu não usar todos os banhos do mês?', a: 'Os banhos são mensais e não se acumulam. Por isso a gente manda lembrete pelo WhatsApp para você aproveitar.' },
        { q: 'O plano serve para gatos?', a: 'Sim! Os planos valem para cães e gatos. Os serviços de cada plano são adaptados para a espécie.' },
        { q: 'Posso assinar para mais de um pet?', a: 'Pode. Cada pet tem o seu plano, e a gente conversa sobre condições especiais para quem tem mais de um.' },
        { q: 'Qual é a forma de pagamento?', a: 'Combinamos pelo WhatsApp: Pix, cartão ou boleto, conforme sua preferência.' },
      ],
    },

    final: {
      titulo: 'DÊ AO SEU PET O CUIDADO QUE ELE <em>MERECE</em>',
      sub: 'Fale com a gente agora e garanta sua vaga de Sócio Fundador.',
      botao: 'Chamar no WhatsApp',
    },

    rodape: {
      frase: 'O melhor lugar para o seu pet.',
      endereco: 'Endereço',
      horarios: 'Horários',
      contato: 'Contato',
      mapa: 'Como chegar',
      direitos: 'Todos os direitos reservados.',
    },

    cenas: ['01 · Abertura', '02 · Manifesto', '03 · Como funciona', '04 · Um dia na Agrovet', '05 · Por que assinar', '06 · Planos', '07 · Sócio fundador', '08 · Nossa história', '09 · Estrutura', '10 · Perguntas'],
  },

  /* ---------- FOTOS (nome do arquivo em imagens/banco, sem tamanho nem extensão) ---------- */
  fotos: {
    heroFundo: 'cao-por-do-sol',
    manifesto: ['vet-sentado', 'loja-passeio', 'creche-brincando'],
    historia: 'tosa',
    ctaFinal: 'cao-dourado',
    tommy: 'imagens/pets/tommy.webp',      // foto real do Tommy
    logo: 'imagens/logo/logo.webp',
  },

  // descrições (alt) das fotos de banco
  alt: {
    'cao-dourado': 'Cão golden retriever sorrindo olhando para a câmera',
    'cao-por-do-sol': 'Cão golden retriever caminhando ao pôr do sol',
    'vet-sentado': 'Veterinário de jaleco azul sentado ao lado de um cachorro',
    'loja-passeio': 'Cachorro passeando de coleira dentro de uma loja',
    'loja-brinquedo': 'Cachorro preto segurando um brinquedo de pelúcia',
    'creche-brincando': 'Dois cães brincando juntos ao ar livre',
    'creche-grupo': 'Grupo de cães sentados lado a lado',
    'chegada-dalmata': 'Cachorro dálmata de coleira ao lado do tutor',
    'banho-espuma': 'Chihuahua tomando banho com espuma na cabeça',
    'vet-exame': 'Veterinário examinando um cachorro pastor-alemão',
    'tutora-abraco': 'Mulher sorrindo abraçada ao seu cachorro',
    'tosa': 'Tosadora cuidando de um yorkshire na mesa de tosa',
    'vet-mesa': 'Veterinário de jaleco azul examinando um cachorro deitado na mesa',
    'banho-toalha': 'Yorkshire enrolado em uma toalha depois do banho',
    'hotel-cama': 'Cachorro descansando em uma cama confortável',
    'filhote-closeup': 'Filhote de golden retriever visto de cima, sorrindo',
    'gato-tigrado': 'Gato tigrado de olhos dourados',
    'tutora-shihtzu': 'Mulher abraçando um cachorro shih tzu',
  },
};
