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
    expect(offerConfig.price.formatted).toBe('R$ 19,90');
    expect(offerConfig.price.paymentType).toBe('Pagamento único');
  });

  it('usa entregas via WhatsApp e e-mail sem mencionar Cakto ou jargões técnicos no texto visível', () => {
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
    expect(allCopy).toContain('24 acessórios para fotos');
    expect(allCopy).toContain('whatsapp e e-mail');

    // Sem referências visíveis à Cakto nem termos técnicos/proibidos
    expect(allCopy).not.toContain('cakto');
    expect(allCopy).not.toContain('rolagem silenciosa');
    expect(allCopy).not.toContain('diagramação limpa');
    expect(allCopy).not.toContain('qr code');
    expect(allCopy).not.toContain('instalar aplicativo na tv');
  });
});
