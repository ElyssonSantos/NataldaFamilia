export interface TestimonialItem {
  /**
   * Caminho da imagem do print autorizado dentro de `public/images/depoimentos/`.
   * Exemplo: '/images/depoimentos/print-01.webp'
   *
   * IMPORTANTE: Oculte telefones, nomes completos, fotos sensíveis e quaisquer
   * dados pessoais antes de publicar um print. Nunca use imagens ilustrativas do kit.
   */
  image: string;
  /** Descrição acessível da imagem para leitores de tela. */
  alt: string;
  /** Legenda opcional exibida abaixo do print ou na ampliação. */
  caption?: string;
}

export interface OfferLink {
  label: string;
  href: string;
}

export interface OfferConfig {
  productName: string;
  price: {
    /** Valor exibido na página: é o TOTAL pago no checkout. */
    formatted: string;
    /** Total pago pelo comprador no checkout (usado no Pixel). */
    amount: number;
    paymentType: string;
    /**
     * Composição do total (opção B da folha de decisão da taxa, 14/12/2026):
     * preço do produto na Cakto R$ 18,91 + taxa de serviço da plataforma
     * R$ 0,99 = total R$ 19,90. Se o Elysson escolher a opção A (manter
     * R$ 19,90 + R$ 0,99 = R$ 20,89), troque formatted/amount para
     * 'R$ 20,89'/20.89 e use os textos da variante A do RESUMO-PAGINA-TAXA.md.
     */
    productPriceFormatted: string;
    serviceFeeFormatted: string;
    totalNote: string;
  };
  /** Garantia prometida no checkout da Cakto (confirmar ativa na compra-teste). */
  guaranteeDays: number;
  /**
   * URL real de checkout da Cakto (ou defina VITE_CAKTO_CHECKOUT_URL na Vercel).
   * Todos os botões de compra usam exatamente essa configuração, preservam UTMs,
   * parâmetros de campanha e rastreamento sem apagar parâmetros pré-existentes no link.
   */
  checkoutUrl: string;
  /**
   * Opcional: ID do Meta Pixel caso deseje disparar PageView e InitiateCheckout
   * automaticamente pelo app (ou mantenha vazio se o pixel já estiver no GTM/HTML).
   */
  metaPixelId: string;
  /**
   * Prints reais autorizados salvos em `/public/images/depoimentos/`.
   * Enquanto estiver vazio (`[]`), a seção de depoimentos fica oculta na versão pública.
   */
  testimonials: TestimonialItem[];
  support?: OfferLink;
  legalLinks: OfferLink[];
}

const envCheckoutUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_CAKTO_CHECKOUT_URL
    ? String(import.meta.env.VITE_CAKTO_CHECKOUT_URL)
    : '';

const envPixelId =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_META_PIXEL_ID
    ? String(import.meta.env.VITE_META_PIXEL_ID)
    : '';

export const offerConfig: OfferConfig = {
  productName: 'Natal da Família Completo',
  price: {
    formatted: 'R$ 19,90',
    amount: 19.9,
    paymentType: 'Pagamento único',
    productPriceFormatted: 'R$ 18,91',
    serviceFeeFormatted: 'R$ 0,99',
    totalNote:
      'Total no checkout: R$ 19,90 (R$ 18,91 do kit + R$ 0,99 de taxa de serviço da plataforma)',
  },
  guaranteeDays: 7,

  // 1) LINK REAL DO CHECKOUT DA CAKTO (ou defina VITE_CAKTO_CHECKOUT_URL):
  checkoutUrl: envCheckoutUrl || 'https://pay.cakto.com.br/fjh4kgc_1462830',

  // 2) OPCIONAL — ID DO META PIXEL (ou defina VITE_META_PIXEL_ID):
  metaPixelId: envPixelId || '3640969116068673',

  // 3) CADASTRE AQUI OS PRINTS REAIS DE /public/images/depoimentos/:
  testimonials: [],

  // 4) OPCIONAL — SÓ PREENCHA COM CANAIS/PÁGINAS REAIS PUBLICADOS:
  support: undefined,
  legalLinks: [],
};
