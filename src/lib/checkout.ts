export interface CheckoutResolution {
  isConfigured: boolean;
  href: string | null;
}

const TRACKED_CAMPAIGN_KEYS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id',
  'fbclid',
  'gclid',
  'ttclid',
  'src',
  'sck',
  'xcod',
  'ref',
  'subid',
]);

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Resolve a URL real do checkout da Cakto preservando todos os parâmetros
 * já configurados no link base e anexando parâmetros de campanha/Meta da visita.
 * Quando o link ainda não está configurado, retorna `href: null` para jamais
 * redirecionar botões de compra a âncoras falsas como `#oferta-final`.
 */
export function buildCheckoutHref(
  rawCheckoutUrl: string,
  currentSearch: string = '',
): CheckoutResolution {
  const trimmed = rawCheckoutUrl.trim();
  if (!trimmed) {
    return {
      isConfigured: false,
      href: null,
    };
  }

  let normalizedUrl = trimmed;
  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(normalizedUrl)) {
    normalizedUrl = `https://${normalizedUrl}`;
  }

  try {
    const targetUrl = new URL(normalizedUrl);
    if (!targetUrl.hostname.includes('.')) {
      return { isConfigured: false, href: null };
    }

    const visitParams = new URLSearchParams(currentSearch);
    const predefinedKeys = new Set<string>();
    for (const key of targetUrl.searchParams.keys()) {
      predefinedKeys.add(key);
    }

    for (const [key, value] of visitParams.entries()) {
      if (!value) continue;
      const lowerKey = key.toLowerCase();
      const shouldPreserve =
        TRACKED_CAMPAIGN_KEYS.has(lowerKey) || lowerKey.startsWith('utm_');
      if (!shouldPreserve) continue;
      if (predefinedKeys.has(key)) continue;
      targetUrl.searchParams.append(key, value);
    }

    return {
      isConfigured: true,
      href: targetUrl.toString(),
    };
  } catch {
    return {
      isConfigured: false,
      href: null,
    };
  }
}

export function trackInitiateCheckout(productName: string, amount: number) {
  if (typeof window === 'undefined') return;
  try {
    // ClickCheckout (custom event): mede o clique no botão de compra.
    // O InitiateCheckout oficial é o nativo da Cakto, disparado ao carregar o checkout.
    window.fbq?.('trackCustom', 'ClickCheckout', {
      content_name: productName,
      currency: 'BRL',
      // Valor do produto (R$ 18,91), igual ao InitiateCheckout da Cakto.
      // O total exibido ao comprador continua R$ 19,90 (com a taxa da plataforma).
      value: 18.91,
    });
    window.dataLayer?.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: 'BRL',
        value: amount,
        items: [{ item_name: productName, price: amount, quantity: 1 }],
      },
    });
  } catch {
    // Nunca bloqueia o fluxo de compra caso bloqueadores de anúncios impeçam pixels
  }
}
