import { DIGITAL_GAMES_COPY, DIGITAL_GAMES_LIST, VIDEO_DEMOS } from '../data/salesPageData';
import { BuyButton } from './BuyButton';
import { ChristmasTitle } from './ChristmasTitle';
import { CheckBadgeIcon, FairyLightGarland, GoldStar, SectionGarlandDivider } from './Ornaments';
import { VideoPreviewCard } from './VideoPreviewCard';

interface DigitalGamesSectionProps {
  onUnconfiguredClick: () => void;
}

export function DigitalGamesSection({ onUnconfiguredClick }: DigitalGamesSectionProps) {
  return (
    <section
      id="jogos-digitais"
      className="scene-crimson-digital relative overflow-hidden pb-12 text-[#FFF1D2] sm:pb-16 lg:pb-20"
    >
      <SectionGarlandDivider tone="red" />
      <FairyLightGarland className="pointer-events-none absolute top-6 left-0 h-8 w-full opacity-70" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ChristmasTitle
            as="h2"
            size="section"
            surface="plaque"
            segments={[
              { text: 'Transforme', tone: 'red' },
              { text: 'sua sala', tone: 'green' },
              { text: 'em um palco', tone: 'red' },
              { text: 'de diversão!', tone: 'green' },
            ]}
          />
          <p className="mt-4 text-[1rem] leading-relaxed font-medium text-[#FFF1D2]/95 sm:text-[1.125rem]">
            {DIGITAL_GAMES_COPY.explanation}
          </p>
        </div>

        <div className="mt-8 grid items-center gap-7 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Cenário aconchegante de sala natalina com televisão exibindo o app real */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[500px] overflow-hidden rounded-3xl border-2 border-[#FFC94A]/45 bg-[#2B0407] p-4 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.7)] sm:p-6">
              {/* Iluminação quente de sala decorada com luzes de árvore */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_22%,rgba(255,201,74,0.28)_0%,transparent_34%),radial-gradient(circle_at_88%_26%,rgba(8,114,45,0.42)_0%,transparent_38%),radial-gradient(circle_at_50%_95%,rgba(255,201,74,0.18)_0%,transparent_55%)]"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Moldura realista de TV na sala */}
                <div className="relative w-full rounded-2xl border-[6px] border-[#1A1A1D] bg-[#0B1F16] p-3 shadow-[0_18px_34px_rgba(0,0,0,0.75)] sm:border-[8px] sm:p-4">
                  <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_center,#0B472B_0%,#032114_100%)] py-2.5 sm:py-3">
                    {/* Estrelinhas decorativas na tela da TV */}
                    <GoldStar className="pointer-events-none absolute top-3 left-4 h-4 w-4 opacity-75 animate-twinkle" />
                    <GoldStar className="pointer-events-none absolute right-5 bottom-4 h-5 w-5 opacity-80 animate-twinkle" />

                    {/* Tela espelhada real do app (mantém proporção exata 540x1050) */}
                    <div className="w-[175px] overflow-hidden rounded-2xl border-2 border-[#FFC94A]/65 shadow-2xl sm:w-[205px]">
                      <VideoPreviewCard
                        asset={VIDEO_DEMOS.app}
                        compact
                        className="rounded-xl border-0"
                      />
                    </div>
                  </div>
                </div>

                {/* Base e pedestal da TV + rack aconchegante */}
                <div className="h-3 w-12 bg-[#1A1A1D]" aria-hidden="true" />
                <div
                  className="h-2 w-32 rounded-full bg-gradient-to-r from-[#2D2D32] via-[#505058] to-[#2D2D32] shadow-md"
                  aria-hidden="true"
                />
                <div
                  className="mt-1 h-2.5 w-full rounded-full bg-gradient-to-r from-[#4A1C0A] via-[#6D2E14] to-[#4A1C0A] opacity-85"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Lista dos 5 jogos digitais + CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC94A]/50 bg-[#032719]/85 px-4 py-1.5 text-[0.875rem] font-extrabold tracking-wide uppercase text-[#FFC94A]">
              5 jogos no aplicativo
            </span>

            <ul className="mt-5 grid w-full gap-3 text-left">
              {DIGITAL_GAMES_LIST.map((game) => (
                <li
                  key={game.name}
                  className="flex items-start gap-3 rounded-2xl border border-[#FFC94A]/25 bg-[#032719]/65 px-4 py-3 shadow-sm"
                >
                  <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <div className="min-w-0">
                    <span className="font-['Baloo_2'] block text-[1.125rem] font-extrabold leading-snug text-[#FFC94A]">
                      {game.name}
                    </span>
                    <p className="text-[1rem] leading-snug text-[#FFF1D2]/90">
                      {game.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 w-full sm:w-auto">
              <BuyButton
                id="digital-buy-button"
                label={DIGITAL_GAMES_COPY.ctaLabel}
                onUnconfiguredClick={onUnconfiguredClick}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
