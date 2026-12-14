import { describe, expect, it } from 'vitest';
import { offerConfig } from '../config/offer';
import {
  FAQ_ITEMS,
  FINAL_OFFER_ITEMS,
  HERO_COPY,
  KIT_BLOCKS,
} from '../data/salesPageData';

describe('Integridade da oferta e copy', () => {
  it('inicia com checkout da Cakto configurado e sem depoimentos fictícios', () => {
    expect(offerConfig.checkoutUrl).toBe(
      'https://pay.cakto.com.br/fjh4kgc_1462544',
    );
    expect(offerConfig.testimonials).toEqual([]);
    expect(offerConfig.price.formatted).toBe('R$ 19,90');
    expect(offerConfig.price.paymentType).toBe('pagamento único');
  });

  it('mantém as quantidades e promessas confirmadas sem termos proibidos', () => {
    const allCopy = JSON.stringify({
      HERO_COPY,
      KIT_BLOCKS,
      FINAL_OFFER_ITEMS,
      FAQ_ITEMS,
    }).toLowerCase();

    expect(allCopy).toContain('90 jogos');
    expect(allCopy).toContain('5 minigames digitais');
    expect(allCopy).toContain('40 desenhos');
    expect(allCopy).toContain('24 peças');
    expect(allCopy).toContain('jogue na tv com o modo de apresentação');
    expect(allCopy).not.toContain('qr code');
    expect(allCopy).not.toContain('instalar aplicativo na tv');
    expect(allCopy).not.toContain('sincronizadas entre celulares');
  });
});
