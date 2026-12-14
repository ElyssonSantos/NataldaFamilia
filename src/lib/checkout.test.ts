import { describe, expect, it } from 'vitest';
import { buildCheckoutHref } from './checkout';

describe('buildCheckoutHref', () => {
  it('retorna isConfigured: false quando o link está vazio', () => {
    expect(buildCheckoutHref('', '?utm_source=meta')).toEqual({
      isConfigured: false,
      href: '#oferta-final',
    });
    expect(buildCheckoutHref('   ', '?utm_source=meta')).toEqual({
      isConfigured: false,
      href: '#oferta-final',
    });
  });

  it('preserva todas as UTMs e parâmetros de anúncio sem apagar parâmetros do link base', () => {
    const result = buildCheckoutHref(
      'https://pay.cakto.com.br/abc123?utm_source=checkout_fixo&coupon=NATAL',
      '?utm_source=facebook&utm_medium=cpc&utm_campaign=natal_2026&utm_content=video_bingo&utm_term=familia&fbclid=IwAR123',
    );

    expect(result.isConfigured).toBe(true);
    const parsed = new URL(result.href);
    expect(parsed.origin + parsed.pathname).toBe('https://pay.cakto.com.br/abc123');
    // Não sobrescreve parâmetro já definido no link da Cakto
    expect(parsed.searchParams.get('utm_source')).toBe('checkout_fixo');
    expect(parsed.searchParams.get('coupon')).toBe('NATAL');
    // Adiciona os demais parâmetros da visita
    expect(parsed.searchParams.get('utm_medium')).toBe('cpc');
    expect(parsed.searchParams.get('utm_campaign')).toBe('natal_2026');
    expect(parsed.searchParams.get('utm_content')).toBe('video_bingo');
    expect(parsed.searchParams.get('utm_term')).toBe('familia');
    expect(parsed.searchParams.get('fbclid')).toBe('IwAR123');
  });

  it('ignora parâmetros vazios e preserva hash da URL', () => {
    const result = buildCheckoutHref(
      'https://pay.cakto.com.br/xyz#pix',
      '?utm_source=ig&utm_medium=',
    );

    expect(result.isConfigured).toBe(true);
    const parsed = new URL(result.href);
    expect(parsed.searchParams.get('utm_source')).toBe('ig');
    expect(parsed.searchParams.has('utm_medium')).toBe(false);
    expect(parsed.hash).toBe('#pix');
  });
});
