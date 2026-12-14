import { describe, expect, it } from 'vitest';
import { offerConfig } from '../config/offer';
import {
  DIGITAL_GAMES_COPY,
  DIGITAL_GAMES_LIST,
  FAQ_ITEMS,
  FINAL_OFFER_ITEMS,
  HERO_COPY,
  HOW_TO_RECEIVE_STEPS,
  PRINTED_GAMES_COPY,
} from '../data/salesPageData';

describe('Integridade comercial e textual da página', () => {
  it('mantém checkout da Cakto configurado e inicia sem depoimentos inventados', () => {
    expect(offerConfig.checkoutUrl).toBe('https://pay.cakto.com.br/fjh4kgc_1462830');
    expect(offerConfig.testimonials).toEqual([]);
    // Opção B da taxa (14/12/2026): total exibido = total pago no checkout.
    expect(offerConfig.price.formatted).toBe('R$ 19,90');
    expect(offerConfig.price.amount).toBe(19.9);
    expect(offerConfig.price.productPriceFormatted).toBe('R$ 18,91');
    expect(offerConfig.price.serviceFeeFormatted).toBe('R$ 0,99');
    expect(offerConfig.price.paymentType).toBe('Pagamento único');
    expect(offerConfig.guaranteeDays).toBe(7);
  });

  it('promete só o que o produto oficial entrega: e-mail, garantia e QR Code, sem WhatsApp', () => {
    const allCopy = JSON.stringify({
      HERO_COPY,
      PRINTED_GAMES_COPY,
      DIGITAL_GAMES_COPY,
      DIGITAL_GAMES_LIST,
      FINAL_OFFER_ITEMS,
      HOW_TO_RECEIVE_STEPS,
      FAQ_ITEMS,
    }).toLowerCase();

    expect(allCopy).toContain('90 jogos');
    expect(allCopy).toContain('5 jogos digitais');
    expect(allCopy).toContain('40 desenhos');
    expect(allCopy).toContain('12 cartelas');
    expect(allCopy).toContain('24 fichas de sorteio');
    expect(allCopy).toContain('16 plaquinhas');
    expect(allCopy).toContain('por e-mail');
    expect(allCopy).toContain('garantia de 7 dias');
    expect(allCopy).toContain('qr code');
    expect(allCopy).toContain('r$ 19,90 no total');

    // Entrega por WhatsApp está desligada na Cakto: nunca prometer.
    expect(allCopy).not.toContain('whatsapp');
    expect(allCopy).not.toContain('sem taxas extras');
    expect(allCopy).not.toContain('30 símbolos');
    expect(allCopy).not.toContain('cartinha');

    // Sem referências visíveis à Cakto nem termos técnicos/proibidos
    expect(allCopy).not.toContain('cakto');
    expect(allCopy).not.toContain('rolagem silenciosa');
    expect(allCopy).not.toContain('diagramação limpa');
    expect(allCopy).not.toContain('instalar aplicativo na tv');
  });
});
