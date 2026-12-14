import React from 'react';
import { HERO_COPY } from '../data/salesPageData';
import { BuyButton } from './BuyButton';
import { ChristmasTitle } from './ChristmasTitle';
import { FairyLightGarland, GoldStar, PineSprig } from './Ornaments';
import { SnowSparkles } from './SnowSparkles';

interface HeroSectionProps {
  heroCtaRef: React.Ref<HTMLAnchorElement & HTMLButtonElement>;
  onOpenBingoPreview: () => void;
  onUnconfiguredClick: () => void;
}

export function HeroSection({
  heroCtaRef,
  onOpenBingoPreview,
  onUnconfiguredClick,
}: HeroSectionProps) {
  return (
    <header className="scene-pine-hero relative overflow-hidden pb-8 text-[#FFF1D2] sm:pb-12 lg:pb-16">
      <SnowSparkles />

      {/* Luzinhas e ramos natalinos no topo */}
      <FairyLightGarland className="pointer-events-none absolute top-0 left-0 h-8 w-full opacity-90 sm:h-10" />
      <PineSprig className="pointer-events-none absolute -top-2 -left-6 opacity-80 sm:-left-2" />
      <PineSprig className="pointer-events-none absolute -top-2 -right-6 -scale-x-100 opacity-80 sm:-right-2" />
      <div className="candy-cane-strip h-1.5 w-full" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-4 sm:px-6 sm:pt-8 lg:px-8 lg:pt-12">
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-10">
          {/* Coluna principal: Placa natalina + subheadline + preço + CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <ChristmasTitle
              as="h1"
              size="hero"
              surface="plaque"
              segments={[
                { text: 'Neste', tone: 'green' },
                { text: 'Natal,', tone: 'red' },
                { text: 'a diversão', tone: 'green' },
                { text: 'vai muito além', tone: 'red' },
                { text: 'da ceia!', tone: 'green' },
              ]}
            />

            <p className="mt-3.5 max-w-xl text-[1rem] leading-[1.48] font-medium text-[#FFF1D2]/95 sm:mt-5 sm:text-[1.0625rem] sm:leading-[1.6]">
              {HERO_COPY.subheadline}
            </p>

            <div className="mt-3 flex flex-col items-center gap-2.5 w-full sm:mt-4 lg:items-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFC94A]/45 bg-[#032719]/80 px-4 py-1 shadow-inner">
                <GoldStar className="h-4 w-4 shrink-0" />
                <span className="font-['Baloo_2'] text-[1.25rem] font-extrabold tracking-tight text-[#FFC94A] tabular-nums sm:text-[1.5rem]">
                  {HERO_COPY.priceHighlight}
                </span>
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
                <BuyButton
                  id="hero-buy-button"
                  buttonRef={heroCtaRef}
                  label={HERO_COPY.ctaLabel}
                  onUnconfiguredClick={onUnconfiguredClick}
                />

                <a
                  href="#jogos-para-imprimir"
                  className="pressable inline-flex min-h-[48px] items-center justify-center rounded-2xl border-2 border-[#FFF1D2]/40 bg-[#032719]/65 px-5 py-2.5 text-[1rem] font-bold text-[#FFF1D2] sm:w-auto"
                >
                  {HERO_COPY.secondaryLabel}
                </a>
              </div>

              <p className="text-[1rem] font-semibold text-[#FFE7A3]">
                Pagamento único • Receba pelo WhatsApp e{' '}
                <span className="whitespace-nowrap">e-mail</span>
              </p>
            </div>
          </div>

          {/* Composição em camadas com os materiais reais do kit */}
          <div className="relative z-10 lg:col-span-6">
            <div
              className="relative mx-auto flex h-[196px] w-full max-w-[350px] items-center justify-center sm:h-[290px] sm:max-w-[440px] lg:h-[420px] lg:max-w-[520px]"
              aria-label="Prévia do kit completo: cartela real de Bingo Natalino, aplicativo no celular e plaquinha da cabine de fotos"
            >
              {/* Halo dourado quente atrás dos materiais */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#FFC94A]/22 blur-3xl"
              />

              <GoldStar className="pointer-events-none absolute top-2 right-2 z-10 h-5 w-5 animate-twinkle sm:top-5 sm:right-6 sm:h-6 sm:w-6" />
              <GoldStar className="pointer-events-none absolute bottom-4 left-2 z-10 h-4 w-4 animate-twinkle sm:bottom-8 sm:left-4" />

              {/* Cartela real de Bingo Natalino */}
              <button
                type="button"
                onClick={onOpenBingoPreview}
                aria-label="Ampliar cartela real de Bingo Natalino"
                className="pressable card-tilt-hover relative z-20 -ml-14 h-[176px] w-[124px] -rotate-3 overflow-hidden rounded-xl border-2 border-[#FFF1D2] bg-[#FFFDF8] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.72)] sm:-ml-20 sm:h-[255px] sm:w-[180px] lg:-ml-24 lg:h-[368px] lg:w-[260px]"
              >
                <img
                  src="/natal-da-familia/bingo.webp"
                  alt="Cartela do Bingo Natalino incluída no kit"
                  width={740}
                  height={1047}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </button>

              {/* Celular com o Quiz da Ceia */}
              <div className="relative z-20 -ml-6 mt-2 h-[168px] w-[88px] rotate-3 rounded-[16px] border-[3px] border-[#0D1E16] bg-[#03130B] p-[2px] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.78)] sm:-ml-8 sm:h-[238px] sm:w-[124px] sm:rounded-[22px] sm:border-[4px] lg:-ml-10 lg:h-[340px] lg:w-[178px] lg:rounded-[26px] lg:border-[5px]">
                <div className="h-full w-full overflow-hidden rounded-[12px] bg-[#FFF1D2] sm:rounded-[16px] lg:rounded-[20px]">
                  <img
                    src="/natal-da-familia/previa-app-poster.webp"
                    alt="Tela do Quiz da Ceia no aplicativo dos jogos digitais"
                    width={540}
                    height={1050}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Plaquinha recortável da cabine */}
              <div className="animate-float absolute right-1 bottom-0 z-30 w-[134px] -rotate-2 overflow-hidden rounded-xl border-2 border-[#FFC94A]/70 bg-white p-0.5 shadow-[0_14px_28px_-6px_rgba(0,0,0,0.72)] sm:right-3 sm:bottom-2 sm:w-[176px] lg:right-3 lg:bottom-5 lg:w-[224px]">
                <img
                  src="/natal-da-familia/plaquinha-sobremesa.webp"
                  alt="Plaquinha da cabine de fotos: Só vim pela sobremesa"
                  width={339}
                  height={193}
                  decoding="async"
                  className="block h-auto w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
