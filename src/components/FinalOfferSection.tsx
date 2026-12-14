import React from 'react';
import { offerConfig } from '../config/offer';
import { FINAL_OFFER_ITEMS } from '../data/salesPageData';
import { BuyButton } from './BuyButton';
import { GoldStar, PineSprig } from './Ornaments';

interface FinalOfferSectionProps {
  finalCtaRef: React.Ref<HTMLAnchorElement>;
  onUnconfiguredClick: () => void;
}

export function FinalOfferSection({
  finalCtaRef,
  onUnconfiguredClick,
}: FinalOfferSectionProps) {
  return (
    <section
      id="oferta-final"
      className="hero-surface relative overflow-hidden py-12 text-[#FAF4E4] sm:py-16 lg:py-20"
    >
      <PineSprig className="pointer-events-none absolute -top-2 -right-4 -scale-x-100 opacity-50" />
      <PineSprig className="pointer-events-none absolute -bottom-3 -left-6 opacity-40" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#DFB457]/35 bg-[#071E14]/70 p-5 shadow-2xl sm:p-8 lg:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Capa real do produto */}
            <div className="mx-auto w-full max-w-[290px] sm:max-w-[340px] lg:col-span-5 lg:max-w-none">
              <div
                className="overflow-hidden rounded-2xl border border-[#DFB457]/40 bg-[#0B2B1D] shadow-xl"
                style={{ aspectRatio: '1 / 1' }}
              >
                <img
                  src="/natal-da-familia/capa-produto.webp"
                  alt="Capa oficial do kit completo Natal da Família com jogos impressos, caderno para colorir, plaquinha da cabine e minigames no celular."
                  width={960}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Resumo dos 4 itens + preço + CTA */}
            <div className="lg:col-span-7">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#9E1D24] px-3 py-1 text-[0.75rem] font-bold tracking-wider uppercase text-[#FFFDF8]">
                <GoldStar className="h-3.5 w-3.5" />
                <span>{offerConfig.productName}</span>
              </div>

              <h2 className="font-display text-[1.75rem] leading-[1.15] font-bold text-[#FFFDF8] sm:text-[2.25rem]">
                Tudo pronto para a sua ceia em um único pacote digital
              </h2>

              <ul className="mt-5 grid gap-2.5">
                {FINAL_OFFER_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5BD64] text-[0.75rem] font-bold text-[#092217]"
                    >
                      ✓
                    </span>
                    <span className="text-[1rem] leading-snug text-[#FAF4E4]">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-[#DFB457]/30 bg-[#0B2B1D]/85 p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="block text-[0.875rem] font-semibold uppercase tracking-wide text-[#D9E7D5]">
                      Valor total · {offerConfig.price.paymentType}
                    </span>
                    <span className="font-display block text-[2.25rem] leading-none font-bold text-[#F3D792] tabular-nums sm:text-[2.625rem]">
                      {offerConfig.price.formatted}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#FAF4E4]/20 bg-[#1A4D36] px-3 py-1 text-[0.875rem] font-semibold text-[#FAF4E4]">
                    Entrega via WhatsApp
                  </span>
                </div>

                <div className="mt-4">
                  <BuyButton
                    id="final-buy-button"
                    buttonRef={finalCtaRef}
                    fullWidth
                    variant="gold"
                    onUnconfiguredClick={onUnconfiguredClick}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
