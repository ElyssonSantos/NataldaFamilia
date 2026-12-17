export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  subtitle: string;
}

export interface VideoPreviewAsset {
  id: string;
  videoSrc: string;
  posterSrc: string;
  width: number;
  height: number;
  title: string;
  description: string;
  durationHint: string;
  alt: string;
}

export interface HowToReceiveStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const HERO_COPY = {
  subheadline:
    'Reúna a família, dê boas risadas e transforme a noite de Natal em uma lembrança inesquecível com mais de 90 jogos para imprimir e 5 jogos digitais para jogar no celular ou na TV.',
  priceHighlight: 'Por apenas R$ 19,90 no total',
  ctaLabel: 'QUERO GARANTIR MEU KIT DE NATAL',
  secondaryLabel: 'Ver os jogos',
  microcopy:
    'Imprima só os favoritos • Pix ou cartão • Receba por e-mail • Garantia de 7 dias',
};

export const PRINTED_GAMES_COPY = {
  subtitle: 'Escolha seus jogos favoritos, imprima e deixe a diversão começar.',
  description:
    'Bingo Natalino com 12 cartelas e fichas de sorteio, Adivinhe o Filme, Memória de Natal com 12 pares, Desafio de Um Minuto, Quiz de Natal impresso e dezenas de brincadeiras ilustradas prontas para colocar na mesa e divertir crianças, pais e avós.',
  ctaLabel: 'QUERO ESSAS BRINCADEIRAS',
};

export const PRINTED_GAME_PREVIEWS: MediaAsset[] = [
  {
    src: '/natal-da-familia/bingo.webp',
    alt: 'Cartela 01 do Bingo Natalino ilustrada para imprimir e marcar na mesa da ceia.',
    width: 740,
    height: 1047,
    title: 'Bingo Natalino',
    subtitle: '12 cartelas ilustradas + 24 fichas de sorteio para recortar',
  },
  {
    src: '/natal-da-familia/filme-pelos-emojis.webp',
    alt: 'Folha do jogo Adivinhe o Filme com sequências de emojis natalinos.',
    width: 740,
    height: 1047,
    title: 'Adivinhe o Filme',
    subtitle: 'Desafios com emojis para adivinhar clássicos do cinema',
  },
  {
    src: '/natal-da-familia/memoria.webp',
    alt: 'Jogo Memória de Natal com 12 pares de cartas ilustradas para recortar e virar na mesa.',
    width: 740,
    height: 1047,
    title: 'Memória de Natal',
    subtitle: '12 pares (24 cartas) para recortar e disputar em família',
  },
  {
    src: '/natal-da-familia/desafio-de-um-minuto.webp',
    alt: 'Folha do Desafio de Um Minuto com 10 provas rápidas para tentar em 60 segundos.',
    width: 740,
    height: 1047,
    title: 'Desafio de Um Minuto',
    subtitle: 'Provas divertidas contra o relógio para animar a sala',
  },
];

export const COLORING_PREVIEWS: MediaAsset[] = [
  {
    src: '/natal-da-familia/colorir-papai-noel.webp',
    alt: 'Desenho para colorir do Papai Noel com seu saco de presentes.',
    width: 740,
    height: 1047,
    title: 'Papai Noel',
    subtitle: 'Ilustração natalina para colorir',
  },
  {
    src: '/natal-da-familia/colorir-rena.webp',
    alt: 'Desenho para colorir da rena com laço de Natal.',
    width: 740,
    height: 1047,
    title: 'Rena de laço',
    subtitle: 'Personagens de Natal para pintar',
  },
  {
    src: '/natal-da-familia/colorir-casinha.webp',
    alt: 'Desenho para colorir da casinha de biscoito natalina.',
    width: 740,
    height: 1047,
    title: 'Casinha de biscoito',
    subtitle: 'Desenhos divertidos para todas as idades',
  },
];

export const VIDEO_DEMOS: Record<'app' | 'printed' | 'coloring', VideoPreviewAsset> = {
  app: {
    id: 'video-app',
    videoSrc: '/natal-da-familia/previa-app.mp4',
    posterSrc: '/natal-da-familia/previa-app-poster.webp',
    width: 540,
    height: 1050,
    title: 'Os 5 jogos digitais em ação',
    description:
      'Veja o Quiz da Ceia com cronômetro, placar de equipes e os 5 jogos digitais no celular ou na TV.',
    durationHint: 'Ver app',
    alt: 'Prévia do aplicativo Natal da Família com o Quiz da Ceia, cronômetro e os 5 jogos digitais.',
  },
  printed: {
    id: 'video-printed',
    videoSrc: '/natal-da-familia/previa-jogos-impressos.mp4',
    posterSrc: '/natal-da-familia/bingo.webp',
    width: 540,
    height: 960,
    title: 'Veja os jogos por dentro',
    description:
      'Dê uma olhada nas páginas ilustradas prontas para imprimir e levar direto para a mesa da ceia.',
    durationHint: 'Ver jogos por dentro',
    alt: 'Prévia em vídeo dos jogos de Natal para imprimir.',
  },
  coloring: {
    id: 'video-coloring',
    videoSrc: '/natal-da-familia/previa-desenhos.mp4',
    posterSrc: '/natal-da-familia/colorir-papai-noel.webp',
    width: 540,
    height: 960,
    title: '40 desenhos para colorir',
    description:
      'Veja vários modelos de desenhos natalinos prontos para distrair as crianças com lápis de cor.',
    durationHint: 'Ver desenhos',
    alt: 'Prévia do caderno com 40 desenhos de Natal para colorir.',
  },
};

export const DIGITAL_GAMES_LIST = [
  { name: 'Quiz da Ceia', detail: 'Perguntas divertidas com cronômetro e placar de equipes' },
  { name: 'Adivinhe o Filme', detail: 'Disputa animada para acertar os filmes pelos emojis' },
  { name: 'Duelo de Memória', detail: 'Encontre os pares e marque pontos na rodada' },
  { name: 'Desafio de Um Minuto', detail: 'Provas rápidas com contagem regressiva de 60s' },
  {
    name: 'Bingo Natalino',
    detail: 'Sorteador digital com os 24 símbolos das 12 cartelas impressas',
  },
];

export const DIGITAL_GAMES_COPY = {
  explanation:
    'Na pasta que chega por e-mail vai o PDF de acesso com o QR Code dos jogos digitais: aponte a câmera do celular, abra direto no aparelho e, se quiser, espelhe a tela na televisão da sala para toda a família jogar junta no modo de apresentação.',
  ctaLabel: 'QUERO JOGAR COM A FAMÍLIA',
};

export const FINAL_OFFER_ITEMS = [
  'Mais de 90 jogos para imprimir em A4',
  'Bingo com 12 cartelas + 24 fichas de sorteio',
  '5 jogos digitais pra TV pelo QR Code',
  '40 desenhos para colorir',
  'Cabine de fotos: 24 peças (16 plaquinhas + 8 acessórios)',
  'Entrega por e-mail após a confirmação do pagamento',
  'Pagamento único, sem mensalidade',
  'Garantia de 7 dias',
];

export const HOW_TO_RECEIVE_STEPS: HowToReceiveStep[] = [
  {
    step: '01',
    title: 'Garanta seu kit',
    description:
      'Faça sua compra com pagamento único: R$ 19,90 no total no checkout.',
  },
  {
    step: '02',
    title: 'Receba por e-mail',
    description:
      'Assim que o pagamento for confirmado, você recebe por e-mail o link da pasta com todos os PDFs do kit.',
  },
  {
    step: '03',
    title: 'Comece a diversão',
    description:
      'Imprima seus jogos favoritos ou abra o PDF de acesso, escaneie o QR Code e jogue os 5 jogos digitais no celular ou na TV.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-recebimento',
    question: 'Como recebo o Natal da Família Completo?',
    answer:
      'A entrega é 100% digital e chega por e-mail. Assim que o pagamento for confirmado, você recebe no e-mail cadastrado o link da pasta com todos os PDFs do kit (jogos para imprimir, desenhos, plaquinhas e o PDF de acesso aos jogos digitais com o QR Code). Confira também a caixa de spam/promoções.',
  },
  {
    id: 'faq-o-que-vem',
    question: 'O que vem exatamente no kit?',
    answer:
      'São 98 jogos e brincadeiras para imprimir em A4 (incluindo o Bingo Natalino com 12 cartelas e 24 fichas de sorteio, a Memória de Natal com 12 pares/24 cartas, o Quiz de Natal impresso e o Desafio de Um Minuto), os 5 jogos digitais para celular e TV acessados pelo QR Code, 40 desenhos para colorir e a cabine de fotos com 24 peças (16 plaquinhas com frases + 8 acessórios para posar). Só Bingo e Memória já somam 60 peças para recortar: 12 cartelas, 24 fichas de sorteio e 24 cartas da memória.',
  },
  {
    id: 'faq-impressao',
    question: 'Preciso imprimir todas as páginas do material?',
    answer:
      'Não! Você escolhe e imprime somente os jogos, desenhos e plaquinhas que quiser usar na sua ceia, quantas cópias precisar.',
  },
  {
    id: 'faq-sem-impressora',
    question: 'Não tenho impressora em casa. Consigo usar o kit?',
    answer:
      'Consegue. Você imprime só os jogos que escolher — dá para imprimir em qualquer papelaria ou gráfica rápida em folha A4, e os 5 jogos digitais (Quiz, Bingo, Adivinhe o Filme, Duelo de Memória e Desafio de Um Minuto) funcionam direto no celular ou na TV pelo QR Code, sem imprimir nada.',
  },
  {
    id: 'faq-celular-tv',
    question: 'Como funcionam os 5 jogos digitais no celular e na TV?',
    answer:
      'Na pasta entregue por e-mail vai um PDF de acesso com o QR Code dos jogos digitais. Aponte a câmera do celular para o QR Code (impresso ou na tela), abra os jogos direto no aparelho e, se quiser jogar com todo mundo olhando para a tela grande da sala, espelhe o celular na televisão usando o modo de apresentação — sem baixar nada na televisão.',
  },
  {
    id: 'faq-idades',
    question: 'Funciona para crianças e adultos juntos?',
    answer:
      'Sim! O kit mistura jogos de mesa fáceis, rodadas rápidas para equipes, 40 desenhos para colorir e cabine de fotos para crianças, pais, tios e avós participarem juntos.',
  },
  {
    id: 'faq-recorrencia',
    question: 'Tem mensalidade ou cobrança repetida?',
    answer:
      'Não. É pagamento único: o total no checkout é R$ 19,90 (R$ 18,91 do kit + R$ 0,99 de taxa de serviço da plataforma, já incluída nesse total). Sem assinatura, sem mensalidade e sem cobrança repetida.',
  },
  {
    id: 'faq-garantia',
    question: 'E se não for para a minha família? Tem garantia?',
    answer:
      'Sim. Você tem garantia de 7 dias: se o kit não for para a sua família, peça o reembolso em até 7 dias após a compra, pelo canal indicado no e-mail de confirmação.',
  },
];
