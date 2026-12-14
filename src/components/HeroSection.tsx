import React from 'react';
import { HERO_COPY } from '../data/salesPageData';
import { BuyButton } from './BuyButton';
import { ArrowRightIcon, GoldStar, PineSprig, RibbonBow } from './Ornaments';

interface HeroSectionProps {
  heroCtaRef: React.Ref<HTMLAnchorElement>;
  onOpenBingoPreview: () => void;
  onUnconfiguredClick: () => void;
}

export function HeroSection({
  heroCtaRef,
  onOpenBingoPreview,
  onUnconfiguredClick,
}: HeroSectionProps) {
  return (
    <header className="hero-surface relative overflow-hidden text-[#FAF4E4]">
      {/* Ornamentos discretos de pinheiro e brilho */}
      <PineSprig className="pointer-events-none absolute -top-2 -left-4 opacity-55 sm:opacity-75" />
      <PineSprig className="pointer-events-none absolute -top-2 -right-4 -scale-x-100 opacity-55 sm:opacity-75" />
      <div className="candy-cane-strip h-1.5 w-full" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pt-4 pb-6 sm:px-6 sm:pt-8 sm:pb-12 lg:px-8 lg:py-14">
        <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-10">
          {/* Coluna de texto e ação imediata */}
          <div className="relative z-10 lg:col-span-6">
            <div className="mb-2.5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#DFB457]/40 bg-[#9E1D24] px-3 py-1 text-[0.75rem] font-bold tracking-wider uppercase text-[#FFFDF8] shadow-sm sm:mb-4 sm:text-[0.8125rem]">
              <GoldStar className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Natal da Família Completo</span>
            </div>

            <h1 className="font-display mb-2 text-[1.75rem] leading-[1.12] font-bold tracking-[-0.02em] text-[#FFFDF8] sm:mb-3 sm:text-[2.5rem] lg:text-[3.25rem]">
              {HERO_COPY.title}
            </h1>

            <p className="mb-3.5 max-w-xl text-[1rem] leading-[1.45] text-[#E6EFE4] sm:mb-5 sm:text-[1.0625rem] sm:leading-[1.6]">
              {HERO_COPY.description}
            </p>

            {/* Oferta e CTA visíveis acima da dobra em 390x844 px */}
            <div className="flex flex-col gap-2 sm:gap-3">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-display text-[1.5rem] font-bold text-[#F3D792] tabular-nums sm:text-[1.875rem]">
                  R$ 19,90
                </span>
                <span className="text-[1rem] font-medium text-[#D9E7D5]">
                  pagamento único · acesso completo
                </span>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <BuyButton
                  id="hero-buy-button"
                  buttonRef={heroCtaRef}
                  label={HERO_COPY.ctaLabel}
                  variant="gold"
                  onUnconfiguredClick={onUnconfiguredClick}
                />

                <a
                  href="#o-que-vem"
                  className="pressable inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#FAF4E4]/25 bg-[#071E14]/45 px-4 py-2.5 text-[1rem] font-semibold text-[#FAF4E4] sm:w-auto"
                >
                  <span>{HERO_COPY.secondaryLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 rotate-90" />
                </a>
              </div>

              <p className="text-[1rem] font-medium text-[#D9E7D5]/95">
                {HERO_COPY.supportLine}
              </p>
            </div>
          </div>

          {/* Prévia compacta em camadas: Bingo em destaque, celular com Quiz e plaquinha da cabine */}
          <div className="relative z-10 lg:col-span-6">
            <div
              className="relative mx-auto flex h-[212px] w-full max-w-[360px] items-center justify-center sm:h-[290px] sm:max-w-[440px] lg:h-[420px] lg:max-w-[520px]"
              aria-label="Prévia dos materiais: cartela real de Bingo Natalino, aplicativo com Quiz da Ceia e plaquinha da cabine de fotos"
            >
              {/* Halo dourado suave */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#E5BD64]/16 blur-2xl"
              />

              {/* Laço e estrelas */}
              <RibbonBow className="pointer-events-none absolute top-0 left-[38%] z-30 h-6 w-10 -translate-x-1/2 sm:h-7 sm:w-11 lg:top-2" />
              <GoldStar className="pointer-events-none absolute top-3 right-3 z-10 h-5 w-5 opacity-90 lg:top-6 lg:right-6 lg:h-6 lg:w-6" />
              <GoldStar className="pointer-events-none absolute bottom-5 left-2 z-10 h-4 w-4 opacity-80 lg:bottom-8 lg:left-4" />

              {/* 1. Cartela real de Bingo Natalino em destaque */}
              <button
                type="button"
                onClick={onOpenBingoPreview}
                aria-label="Ampliar cartela real de Bingo Natalino"
                className="pressable group relative z-20 -ml-14 h-[182px] w-[129px] -rotate-3 overflow-hidden rounded-lg border border-[#FFFDF8]/70 bg-[#FFFDF8] shadow-[0_18px_38px_-10px_rgba(0,0,0,0.62)] sm:-ml-20 sm:h-[250px] sm:w-[177px] lg:-ml-24 lg:h-[360px] lg:w-[254px] lg:rounded-xl"
              >
                <img
                  src="/natal-da-familia/bingo.webp"
                  alt="Cartela real de Bingo Natalino para imprimir em A4"
                  width={740}
                  height={1047}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </button>

              {/* 2. Celular real com o Quiz da Ceia */}
              <div className="relative z-20 -ml-6 mt-2 h-[170px] w-[90px] rotate-3 rounded-[16px] border-[3px] border-[#1F2D25] bg-[#091811] p-[2px] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.72)] sm:-ml-8 sm:h-[234px] sm:w-[122px] sm:rounded-[22px] sm:border-[4px] lg:-ml-10 lg:h-[336px] lg:w-[176px] lg:rounded-[26px] lg:border-[5px]">
                <div className="h-full w-full overflow-hidden rounded-[12px] bg-[#FAF4E4] sm:rounded-[16px] lg:rounded-[20px]">
                  <img
                    src="/natal-da-familia/previa-app-poster.webp"
                    alt="Tela real do Quiz da Ceia no aplicativo dos minigames"
                    width={540}
                    height={1050}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* 3. Plaquinha real da cabine de fotos ("Só vim pela sobremesa") */}
              <div className="absolute right-2 bottom-1 z-30 w-[136px] -rotate-2 overflow-hidden rounded-lg bg-white p-0.5 shadow-[0_14px_28px_-6px_rgba(0,0,0,0.65)] sm:right-4 sm:bottom-2 sm:w-[172px] lg:right-4 lg:bottom-5 lg:w-[222px] lg:rounded-xl">
                <img
                  src="/natal-da-familia/plaquinha-sobremesa.webp"
                  alt="Plaquinha recortável da cabine de fotos: Só vim pela sobremesa"
                  width={339}
                  height={193}
                  decoding="async"
                  className="block h-auto w-full rounded-[6px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
