import { describe, expect, it } from 'vitest';
import { buildCheckoutHref } from './checkout';

describe('buildCheckoutHref', () => {
  it('retorna isConfigured: false e href: null quando checkoutUrl está vazio (nunca #oferta-final)', () => {
    expect(buildCheckoutHref('', '?utm_source=meta')).toEqual({
      isConfigured: false,
      href: null,
    });
    expect(buildCheckoutHref('   ', '?utm_source=meta')).toEqual({
      isConfigured: false,
      href: null,
    });
  });

  it('preserva todas as UTMs, fbclid e parâmetros da Cakto sem sobrescrever parâmetros pré-definidos', () => {
    const result = buildCheckoutHref(
      'https://pay.cakto.com.br/abc123?utm_source=checkout_fixo&coupon=NATAL',
      '?utm_source=facebook&utm_medium=cpc&utm_campaign=natal_2026&utm_content=balanca_noel&utm_term=familia&fbclid=IwAR123&sck=ig_feed',
    );

    expect(result.isConfigured).toBe(true);
    expect(result.href).not.toBeNull();
    const parsed = new URL(result.href!);
    expect(parsed.origin + parsed.pathname).toBe('https://pay.cakto.com.br/abc123');
    expect(parsed.searchParams.get('utm_source')).toBe('checkout_fixo');
    expect(parsed.searchParams.get('coupon')).toBe('NATAL');
    expect(parsed.searchParams.get('utm_medium')).toBe('cpc');
    expect(parsed.searchParams.get('utm_campaign')).toBe('natal_2026');
    expect(parsed.searchParams.get('utm_content')).toBe('balanca_noel');
    expect(parsed.searchParams.get('utm_term')).toBe('familia');
    expect(parsed.searchParams.get('fbclid')).toBe('IwAR123');
    expect(parsed.searchParams.get('sck')).toBe('ig_feed');
  });

  it('ignora parâmetros vazios e preserva hash da URL', () => {
    const result = buildCheckoutHref(
      'https://pay.cakto.com.br/xyz#pix',
      '?utm_source=ig&utm_medium=',
    );

    expect(result.isConfigured).toBe(true);
    const parsed = new URL(result.href!);
    expect(parsed.searchParams.get('utm_source')).toBe('ig');
    expect(parsed.searchParams.has('utm_medium')).toBe(false);
    expect(parsed.hash).toBe('#pix');
  });
});
