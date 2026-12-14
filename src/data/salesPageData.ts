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
  priceHighlight: 'Por apenas R$ 19,90',
  ctaLabel: 'QUERO GARANTIR MEU KIT DE NATAL',
  secondaryLabel: 'Ver os jogos',
  microcopy: 'Pagamento único • Receba pelo WhatsApp e e-mail',
};

export const PRINTED_GAMES_COPY = {
  subtitle: 'Escolha seus jogos favoritos, imprima e deixe a diversão começar.',
  description:
    'Cartelas de Bingo Natalino, Adivinhe o Filme, Memória de Natal, Desafio de Um Minuto e dezenas de brincadeiras ilustradas prontas para colocar na mesa e divertir crianças, pais e avós.',
  ctaLabel: 'QUERO ESSAS BRINCADEIRAS',
};

export const PRINTED_GAME_PREVIEWS: MediaAsset[] = [
  {
    src: '/natal-da-familia/bingo.webp',
    alt: 'Cartela do Bingo Natalino ilustrada para imprimir e marcar na mesa da ceia.',
    width: 740,
    height: 1047,
    title: 'Bingo Natalino',
    subtitle: 'Cartelas ilustradas para marcar junto com a família',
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
    alt: 'Jogo Memória de Natal com cartas ilustradas para recortar e virar na mesa.',
    width: 740,
    height: 1047,
    title: 'Memória de Natal',
    subtitle: 'Pares natalinos para recortar e disputar em família',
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
  { name: 'Bingo Natalino', detail: 'Sorteador digital pronto para acompanhar as cartelas' },
];

export const DIGITAL_GAMES_COPY = {
  explanation:
    'Você abre direto no celular e também pode espelhar a tela na televisão da sala para toda a família jogar junta no modo de apresentação.',
  ctaLabel: 'QUERO JOGAR COM A FAMÍLIA',
};

export const FINAL_OFFER_ITEMS = [
  'Mais de 90 jogos para imprimir',
  '5 jogos digitais para celular e TV',
  '40 desenhos para colorir',
  '24 acessórios para fotos',
  'Acesso digital',
  'Pagamento único',
];

export const HOW_TO_RECEIVE_STEPS: HowToReceiveStep[] = [
  {
    step: '01',
    title: 'Garanta seu kit',
    description: 'Faça sua compra com pagamento único.',
  },
  {
    step: '02',
    title: 'Receba seu acesso',
    description: 'Após a confirmação, o material chega pelo WhatsApp e e-mail.',
  },
  {
    step: '03',
    title: 'Comece a diversão',
    description: 'Imprima seus jogos favoritos ou abra os jogos digitais.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-recebimento',
    question: 'Como recebo o Natal da Família Completo?',
    answer:
      'A entrega é 100% digital. Assim que a compra de R$ 19,90 for confirmada, o acesso completo chega pelo WhatsApp e também pelo e-mail cadastrado.',
  },
  {
    id: 'faq-impressao',
    question: 'Preciso imprimir todas as páginas do material?',
    answer:
      'Não! Você escolhe e imprime somente os jogos, desenhos e plaquinhas que quiser usar na sua ceia, quantas cópias precisar.',
  },
  {
    id: 'faq-celular-tv',
    question: 'Como funcionam os 5 jogos digitais no celular e na TV?',
    answer:
      'Você abre os jogos direto no celular e, se quiser jogar com todo mundo olhando para a tela grande da sala, basta espelhar o aparelho na televisão usando o modo de apresentação.',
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
      'Não. Você paga apenas R$ 19,90 uma única vez e recebe acesso digital ao kit completo, sem assinatura nem taxas extras.',
  },
];
