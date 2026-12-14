export interface TestimonialItem {
  /**
   * Caminho da imagem do print autorizado dentro de `public/`.
   * Exemplo: '/depoimentos/print-01.webp'
   *
   * IMPORTANTE: Antes de adicionar um print aqui, oculte ou borre
   * telefones, nomes completos, fotos sensíveis e quaisquer dados pessoais.
   * Nunca use imagens ilustrativas do kit (como cabine-familia.webp) como depoimento.
   */
  image: string;
  /** Descrição acessível da imagem para leitores de tela. */
  alt: string;
  /** Legenda opcional exibida abaixo do print no carrossel e na ampliação. */
  caption?: string;
}

export interface OfferLink {
  label: string;
  href: string;
}

export interface OfferConfig {
  productName: string;
  price: {
    formatted: string;
    amount: number;
    paymentType: string;
  };
  /**
   * Cole aqui o link real de checkout da Cakto quando estiver pronto.
   * Exemplo: 'https://pay.cakto.com.br/SEU-CODIGO'
   *
   * Todos os botões de compra usam exatamente este campo e preservam
   * automaticamente os parâmetros de campanha da visita (utm_source,
   * utm_medium, utm_campaign, utm_content, utm_term, fbclid etc.)
   * sem apagar parâmetros que você já tenha colocado no link da Cakto.
   */
  checkoutUrl: string;
  /**
   * Cadastre aqui os prints de WhatsApp autorizados.
   * Enquanto a lista estiver vazia ([]), a seção inteira de depoimentos
   * permanece oculta na página.
   *
   * Exemplo:
   * testimonials: [
   *   {
   *     image: '/depoimentos/print-01.webp',
   *     alt: 'Mensagem no WhatsApp elogiando o Bingo de Natal em família',
   *     caption: 'Família jogou o Bingo logo após a ceia',
   *   },
   * ],
   */
  testimonials: TestimonialItem[];
  /**
   * Dados reais opcionais para o rodapé. Deixe vazio/omitido enquanto não
   * houver canal oficial de suporte ou páginas legais publicadas.
   */
  support?: OfferLink;
  legalLinks: OfferLink[];
}

export const offerConfig: OfferConfig = {
  productName: 'Natal da Família Completo',
  price: {
    formatted: 'R$ 19,90',
    amount: 19.9,
    paymentType: 'pagamento único',
  },

  // 1) COLE AQUI O LINK REAL DO CHECKOUT DA CAKTO:
  checkoutUrl: 'https://pay.cakto.com.br/fjh4kgc_1462544',

  // 2) CADASTRE AQUI OS PRINTS DE WHATSAPP AUTORIZADOS (OCULTE TELEFONES E DADOS PESSOAIS ANTES):
  testimonials: [],

  // 3) OPCIONAL — SÓ PREENCHA SE TIVER CANAIS E PÁGINAS REAIS PUBLICADAS:
  support: undefined,
  legalLinks: [],
};
