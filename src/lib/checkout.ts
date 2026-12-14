export interface CheckoutResolution {
  isConfigured: boolean;
  href: string;
}

const CAMPAIGN_FALLBACK_KEYS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'ttclid',
  'src',
  'sck',
  'xcod',
]);

/**
 * Monta o destino final do checkout da Cakto preservando todos os parâmetros
 * já configurados no link base e anexando os parâmetros de campanha da visita
 * (UTMs e identificadores de anúncio) que ainda não existam no destino.
 */
export function buildCheckoutHref(
  rawCheckoutUrl: string,
  currentSearch: string = '',
): CheckoutResolution {
  const trimmed = rawCheckoutUrl.trim();
  if (!trimmed) {
    return {
      isConfigured: false,
      href: '#oferta-final',
    };
  }

  let normalizedUrl = trimmed;
  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(normalizedUrl)) {
    normalizedUrl = `https://${normalizedUrl}`;
  }

  try {
    const targetUrl = new URL(normalizedUrl);
    const visitParams = new URLSearchParams(currentSearch);

    // Registra as chaves que já vieram no link configurado para nunca sobrescrevê-las.
    const predefinedKeys = new Set<string>();
    for (const key of targetUrl.searchParams.keys()) {
      predefinedKeys.add(key);
    }

    for (const [key, value] of visitParams.entries()) {
      if (!value) continue;
      const isCampaignParam =
        CAMPAIGN_FALLBACK_KEYS.has(key) || key.toLowerCase().startsWith('utm_');
      if (!isCampaignParam) continue;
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
      href: '#oferta-final',
    };
  }
}
