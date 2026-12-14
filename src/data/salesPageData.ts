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

export interface KitBlock {
  id: string;
  badge: string;
  title: string;
  quantity: string;
  description: string;
  howItFits: string;
  previewSrc: string;
  previewAlt: string;
  previewWidth: number;
  previewHeight: number;
  objectPosition?: string;
}

export interface HowItWorksStep {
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
  eyebrow: 'Natal da Família Completo · Entrega digital',
  title: 'Já sabe o que jogar na ceia?',
  description:
    'Escolha uma brincadeira do Natal da Família, reúna todo mundo e comece a primeira rodada. Dá pra jogar com os PDFs impressos ou colocar o app na TV.',
  ctaLabel: 'Comprar agora — R$ 19,90',
  secondaryLabel: 'Ver o que vem no kit',
  supportLine: 'Pagamento único · Entrega digital pelo WhatsApp',
};

export const PRINTED_GAME_PREVIEWS: MediaAsset[] = [
  {
    src: '/natal-da-familia/bingo.webp',
    alt: 'Página real da Cartela 01 do Bingo Natalino para imprimir em A4, com 25 figuras natalinas e casa livre central.',
    width: 740,
    height: 1047,
    title: 'Bingo Natalino',
    subtitle: 'Cartela ilustrada A4 pronta para marcar na mesa',
  },
  {
    src: '/natal-da-familia/filme-pelos-emojis.webp',
    alt: 'Página real de Adivinhe o Filme pelos Emojis em A4, com 12 sequências numeradas para responder em equipe.',
    width: 740,
    height: 1047,
    title: 'Adivinhe o Filme',
    subtitle: '12 trios de emojis para decifrar em família',
  },
  {
    src: '/natal-da-familia/memoria.webp',
    alt: 'Página real do jogo Memória de Natal em A4, com 12 pares escondidos de figuras natalinas para recortar.',
    width: 740,
    height: 1047,
    title: 'Memória de Natal',
    subtitle: '12 pares ilustrados para recortar e virar na mesa',
  },
  {
    src: '/natal-da-familia/desafio-de-um-minuto.webp',
    alt: 'Página real do Desafio de Um Minuto em A4, com lista de 10 provas rápidas de 60 segundos no relógio.',
    width: 740,
    height: 1047,
    title: 'Desafio de Um Minuto',
    subtitle: '10 provas rápidas para tentar em 60 segundos',
  },
];

export const COLORING_PREVIEWS: MediaAsset[] = [
  {
    src: '/natal-da-familia/colorir-papai-noel.webp',
    alt: 'Página 01 de 40 do caderno para colorir: Papai Noel e seu saco de presentes.',
    width: 740,
    height: 1047,
    title: 'Papai Noel e seu saco',
    subtitle: 'Página 01 de 40 · Traço limpo A4',
  },
  {
    src: '/natal-da-familia/colorir-rena.webp',
    alt: 'Página 02 de 40 do caderno para colorir: Rena de laço.',
    width: 740,
    height: 1047,
    title: 'Rena de laço',
    subtitle: 'Página 02 de 40 · Personagens de Natal',
  },
  {
    src: '/natal-da-familia/colorir-casinha.webp',
    alt: 'Página 21 de 40 do caderno para colorir: Casinha de biscoito.',
    width: 740,
    height: 1047,
    title: 'Casinha de biscoito',
    subtitle: 'Página 21 de 40 · Gostosuras da ceia',
  },
];

export const VIDEO_DEMOS: Record<'app' | 'printed' | 'coloring', VideoPreviewAsset> = {
  app: {
    id: 'video-app',
    videoSrc: '/natal-da-familia/previa-app.mp4',
    posterSrc: '/natal-da-familia/previa-app-poster.webp',
    width: 540,
    height: 1050,
    title: 'Gravação real do app dos 5 minigames',
    description:
      'Veja o Quiz da Ceia com cronômetro de 30s, placar entre equipes e os 5 minigames digitais no celular — ou jogue na TV com o modo de apresentação.',
    durationHint: 'Toque para assistir',
    alt: 'Prévia do aplicativo Natal da Família mostrando o Quiz da Ceia, cronômetro e os 5 minigames digitais.',
  },
  printed: {
    id: 'video-printed',
    videoSrc: '/natal-da-familia/previa-jogos-impressos.mp4',
    posterSrc: '/natal-da-familia/bingo.webp',
    width: 540,
    height: 960,
    title: 'Folheando os PDFs em A4',
    description:
      'Rolagem pelas páginas reais de Bingo, Adivinhe o Filme, Memória de Natal e Desafio de Um Minuto.',
    durationHint: 'Rolagem silenciosa',
    alt: 'Prévia das folhas em A4 dos jogos de Natal para imprimir.',
  },
  coloring: {
    id: 'video-coloring',
    videoSrc: '/natal-da-familia/previa-desenhos.mp4',
    posterSrc: '/natal-da-familia/colorir-papai-noel.webp',
    width: 540,
    height: 960,
    title: 'Caderno de 40 desenhos para colorir',
    description:
      'Veja páginas variadas com traço grosso em A4: personagens, árvore de Natal, casinha de biscoito e cenas natalinas.',
    durationHint: 'Rolagem silenciosa',
    alt: 'Prévia do caderno de 40 desenhos de Natal para colorir.',
  },
};

export const DIGITAL_MINIGAMES = [
  'Quiz da Ceia com cronômetro e placar de equipes',
  'Adivinhe o Filme em rodadas com pontuação',
  'Duelo de Memória com 6 ou 12 pares',
  'Desafio de Um Minuto com relógio de 60 segundos',
  'Bingo Natalino digital com sorteio dos 30 símbolos',
];

export const KIT_BLOCKS: KitBlock[] = [
  {
    id: 'jogos-impressos',
    badge: 'Para a mesa',
    title: 'Mais de 90 jogos de Natal para imprimir em A4',
    quantity: '+90 jogos em PDF A4',
    description:
      'Cartelas de Bingo, Adivinhe o Filme pelos Emojis, Memória de Natal, Desafio de Um Minuto e vários outros jogos prontos para baixar e imprimir.',
    howItFits:
      'Cada família pode imprimir apenas as páginas escolhidas para puxar uma rodada rápida enquanto a mesa está reunida.',
    previewSrc: '/natal-da-familia/filme-pelos-emojis.webp',
    previewAlt: 'Prévia da folha A4 de Adivinhe o Filme pelos Emojis incluída nos jogos impressos.',
    previewWidth: 740,
    previewHeight: 1047,
  },
  {
    id: 'minigames-digitais',
    badge: 'Celular e TV',
    title: '5 minigames digitais',
    quantity: '5 minigames no app',
    description:
      'Quiz da Ceia, Adivinhe o Filme, Duelo de Memória, Desafio de Um Minuto e Bingo Natalino reunidos em um app leve com opção de jogar no celular.',
    howItFits:
      'Quer reunir a sala inteira olhando para a mesma tela? Jogue na TV com o modo de apresentação e divida a família em equipes.',
    previewSrc: '/natal-da-familia/previa-app-poster.webp',
    previewAlt: 'Tela real do Quiz da Ceia no aplicativo dos 5 minigames digitais.',
    previewWidth: 540,
    previewHeight: 1050,
  },
  {
    id: 'desenhos-colorir',
    badge: 'Entretenimento calmo',
    title: '40 desenhos de Natal para colorir',
    quantity: '40 páginas A4',
    description:
      'Ilustrações de traço limpo com Papai Noel, rena, boneco de neve, árvore, casinha de biscoito e cenas natalinas prontas para lápis de cor ou giz.',
    howItFits:
      'Perfeito para montar um cantinho com papel e lápis enquanto a ceia fica pronta ou depois da sobremesa.',
    previewSrc: '/natal-da-familia/colorir-rena.webp',
    previewAlt: 'Página de colorir da Rena de laço do caderno de 40 desenhos de Natal.',
    previewWidth: 740,
    previewHeight: 1047,
  },
  {
    id: 'cabine-fotos',
    badge: 'Recordação da noite',
    title: 'Cabine de fotos com 24 peças recortáveis',
    quantity: '24 peças em A4',
    description:
      'Folhas em A4 paisagem com plaquinhas de frases divertidas como “Só vim pela sobremesa”, “Fiscal da farofa” e “Pavê ou pra comer?”.',
    howItFits:
      'Basta imprimir em tamanho real, recortar no tracejado e prender em um canudo ou palito para registrar as fotos perto da árvore.',
    previewSrc: '/natal-da-familia/cabine-plaquinhas.webp',
    previewAlt: 'Folha A4 com plaquinhas natalinas recortáveis da cabine de fotos.',
    previewWidth: 740,
    previewHeight: 524,
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '1',
    title: 'Compre na Cakto',
    description:
      'Finalize o pagamento único de R$ 19,90 direto no checkout seguro da Cakto, sem assinatura.',
  },
  {
    step: '2',
    title: 'Receba pelo WhatsApp',
    description:
      'Após a confirmação do pagamento, o acesso digital completo chega no seu WhatsApp para abrir quando quiser.',
  },
  {
    step: '3',
    title: 'Imprima o que escolher ou abra o app',
    description:
      'Imprima apenas os jogos e desenhos que desejar em A4 ou abra os 5 minigames digitais no celular e na TV.',
  },
];

export const FINAL_OFFER_ITEMS = [
  'Mais de 90 jogos de Natal para imprimir em A4',
  '5 minigames digitais (no celular e na TV com o modo de apresentação)',
  '40 desenhos de Natal para colorir',
  'Cabine de fotos com 24 peças recortáveis',
  'Acesso enviado pelo WhatsApp após a confirmação do pagamento',
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-recebimento',
    question: 'Como recebo o Natal da Família Completo?',
    answer:
      'A entrega é 100% digital. Assim que o pagamento de R$ 19,90 for confirmado na Cakto, o acesso ao material completo (PDFs em A4 e link dos minigames digitais) é enviado pelo WhatsApp.',
  },
  {
    id: 'faq-impressao',
    question: 'Preciso imprimir todas as páginas do material?',
    answer:
      'Não. Você recebe os arquivos organizados em A4 e cada família pode imprimir apenas as páginas e brincadeiras que escolher usar na noite de Natal.',
  },
  {
    id: 'faq-celular-tv',
    question: 'Dá para jogar no celular ou na TV?',
    answer:
      'Sim. Os 5 minigames digitais funcionam direto no celular e também contam com modo de apresentação para jogar na TV conectando ou espelhando a tela do aparelho — sem precisar instalar nenhum aplicativo na televisão.',
  },
  {
    id: 'faq-idades',
    question: 'Serve para crianças e adultos juntos?',
    answer:
      'Sim. O pacote junta jogos de mesa fáceis de entender, rodadas em equipe no Quiz e no Desafio de Um Minuto, 40 desenhos para colorir e plaquinhas de fotos para envolver crianças, jovens, pais e avós.',
  },
  {
    id: 'faq-recorrencia',
    question: 'Há alguma cobrança recorrente ou mensalidade?',
    answer:
      'Não. O valor de R$ 19,90 corresponde a pagamento único pelo Natal da Família Completo, sem mensalidades nem cobranças adicionais.',
  },
];
