import React from 'react';
import { offerConfig } from '../config/offer';
import { FINAL_OFFER_ITEMS } from '../data/salesPageData';
import { BuyButton } from './BuyButton';
import { ChristmasTitle } from './ChristmasTitle';
import { CheckBadgeIcon, GoldStar, PineSprig, RibbonBow, SectionGarlandDivider } from './Ornaments';

interface FinalOfferSectionProps {
  finalCtaRef: React.Ref<HTMLAnchorElement & HTMLButtonElement>;
  onUnconfiguredClick: () => void;
}

export function FinalOfferSection({
  finalCtaRef,
  onUnconfiguredClick,
}: FinalOfferSectionProps) {
  return (
    <section
      id="oferta-final"
      className="scene-offer-crown relative overflow-hidden pb-12 text-[#FFF1D2] sm:pb-16 lg:pb-20"
    >
      <SectionGarlandDivider tone="red" />

      <PineSprig className="pointer-events-none absolute top-8 -left-8 opacity-50" />
      <PineSprig className="pointer-events-none absolute top-8 -right-8 -scale-x-100 opacity-50" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mb-6 text-center">
          <ChristmasTitle
            as="h2"
            size="section"
            surface="plaque"
            segments={[
              { text: 'Natal da Família Completo — R$ 19,90 no total', tone: 'green' },
            ]}
          />
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-[#FFF1D2]">98 jogos e brincadeiras para imprimir + 5 jogos digitais para a TV. R$ 18,91 + R$ 0,99 de taxa da plataforma. Entrega por e-mail, logo após a confirmação do pagamento, com garantia de 7 dias.</p>
        </div>

        {/* Caixa de presente natalina com moldura dourada e laço */}
        <div className="relative pt-5">
          <RibbonBow className="pointer-events-none absolute -top-1 left-1/2 z-20 h-10 w-16 -translate-x-1/2 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] sm:h-12 sm:w-20" />

          <div className="relative overflow-hidden rounded-[28px] border-[3px] border-[#FFC94A] bg-[linear-gradient(160deg,#083D24_0%,#032719_62%,#021A10_100%)] p-5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,241,210,0.35)] sm:p-8 lg:p-10">
            <GoldStar className="pointer-events-none absolute top-5 right-6 h-5 w-5 animate-twinkle" />
            <GoldStar className="pointer-events-none absolute bottom-5 left-6 h-4 w-4 animate-twinkle" />

            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
              {/* Capa oficial do kit */}
              <div className="mx-auto w-full max-w-[270px] sm:max-w-[330px] lg:col-span-5 lg:max-w-none">
                <div
                  className="overflow-hidden rounded-2xl border-2 border-[#FFC94A]/70 bg-[#032719] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.7)]"
                  style={{ aspectRatio: '1 / 1' }}
                >
                  <img
                    src="/natal-da-familia/capa-produto.webp"
                    alt="Kit completo Natal da Família com jogos para imprimir, jogos digitais, desenhos e plaquinhas"
                    width={960}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Resumo, preço R$ 19,90 e CTA */}
              <div className="lg:col-span-7">
                <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                  {FINAL_OFFER_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#FFC94A]/20 bg-[#021C12]/70 px-3 py-2.5"
                    >
                      <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0" />
                      <span className="text-[1rem] leading-snug font-semibold text-[#FFF1D2]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl border-2 border-[#FFC94A]/55 bg-[#021A10]/85 p-5 text-center sm:p-6">
                  <span className="block text-[0.9375rem] font-bold uppercase tracking-wider text-[#FFE59E]">
                    Pagamento único • Kit completo • Total no checkout
                  </span>

                  <div className="font-['Baloo_2'] mt-1 text-[3rem] leading-none font-extrabold text-[#FFC94A] tabular-nums sm:text-[3.5rem]">
                    {offerConfig.price.formatted}
                  </div>

                  <p className="mt-1.5 text-[0.9375rem] font-medium text-[#FFF1D2]/85">
                    {offerConfig.price.totalNote}
                  </p>

                  <div className="mt-5">
                    <BuyButton
                      id="final-buy-button"
                      buttonRef={finalCtaRef}
                      fullWidth
                      label="SIM, QUERO MEU KIT COMPLETO!"
                      onUnconfiguredClick={onUnconfiguredClick}
                    />
                  </div>

                  <p className="mt-3 text-[1rem] font-medium text-[#FFF1D2]/90">
                    Pix ou cartão • Receba por e-mail após a confirmação do
                    pagamento.
                  </p>

                  <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#FFC94A]/45 bg-[#032719]/80 px-3.5 py-1.5 text-[0.9375rem] font-bold text-[#FFE7A3]">
                    Garantia de {offerConfig.guaranteeDays} dias — reembolso se
                    não for para a sua família
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
