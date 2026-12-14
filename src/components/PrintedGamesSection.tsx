import { PRINTED_GAMES_COPY, PRINTED_GAME_PREVIEWS, VIDEO_DEMOS } from '../data/salesPageData';
import { BuyButton } from './BuyButton';
import { ChristmasTitle } from './ChristmasTitle';
import type { LightboxSlide } from './LightboxModal';
import { GoldStar, PineSprig, SectionGarlandDivider } from './Ornaments';
import { Reveal } from './Reveal';
import { VideoPreviewCard } from './VideoPreviewCard';

interface PrintedGamesSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number, ariaLabel: string) => void;
  onUnconfiguredClick: () => void;
}

const CARD_TILTS = [
  'md:-rotate-2',
  'md:rotate-1',
  'md:-rotate-1',
  'md:rotate-2',
];

export function PrintedGamesSection({
  onOpenLightbox,
  onUnconfiguredClick,
}: PrintedGamesSectionProps) {
  const printedSlides: LightboxSlide[] = PRINTED_GAME_PREVIEWS.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.subtitle,
    width: item.width,
    height: item.height,
  }));

  return (
    <section
      id="jogos-para-imprimir"
      className="scene-pine-printed relative overflow-hidden pb-12 text-[#FFF1D2] sm:pb-16 lg:pb-20"
    >
      <SectionGarlandDivider tone="pine" />

      <PineSprig className="pointer-events-none absolute top-10 -left-10 opacity-45" />
      <PineSprig className="pointer-events-none absolute right-[-40px] bottom-12 -scale-x-100 opacity-45" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ChristmasTitle
            as="h2"
            size="section"
            surface="plaque"
            segments={[
              { text: 'Mais de 90', tone: 'green' },
              { text: 'motivos', tone: 'red' },
              { text: 'para dar', tone: 'green' },
              { text: 'boas risadas!', tone: 'red' },
            ]}
          />
          <p className="mt-4 text-[1.0625rem] font-semibold leading-relaxed text-[#FFF1D2] sm:text-[1.1875rem]">
            {PRINTED_GAMES_COPY.subtitle}
          </p>
        </div>

        {/* Celular: galeria horizontal com swipe e prévia da próxima carta | Desktop: 4 cartas físicas inclinadas */}
        <div className="mt-8">
          <div className="snap-gallery -mx-4 px-4 pb-3 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
            {PRINTED_GAME_PREVIEWS.map((item, idx) => (
              <Reveal
                key={item.src}
                delayMs={[0, 45, 85, 115][idx] ?? 0}
                className="snap-slide w-[74%] max-w-[270px] shrink-0 sm:w-[46%] md:w-auto md:max-w-none"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(printedSlides, idx, 'Jogos de Natal para imprimir')
                  }
                  className={[
                    'cream-card card-tilt-hover pressable group flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 border-[#FFF1D2] p-2.5 text-left',
                    CARD_TILTS[idx] ?? '',
                  ].join(' ')}
                >
                  <div
                    className="w-full overflow-hidden rounded-xl border border-[#032719]/12 bg-white"
                    style={{ aspectRatio: `${item.width} / ${item.height}` }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-1.5 px-1 pt-3 pb-1">
                    <div>
                      <h3 className="font-['Baloo_2'] text-[1.125rem] font-extrabold leading-snug text-[#063B23]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[1rem] leading-snug text-[#032719]/85">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="text-[0.875rem] font-extrabold text-[#C51019]">
                      Toque para ampliar
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Demonstração em vídeo dos jogos + texto comercial curto + CTA */}
        <div className="mt-8 rounded-3xl border border-[#FFC94A]/35 bg-[#032719]/80 p-5 shadow-2xl sm:mt-10 sm:p-7 lg:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="mx-auto w-full max-w-[260px] lg:col-span-4">
              <VideoPreviewCard asset={VIDEO_DEMOS.printed} compact />
            </div>

            <div className="flex flex-col items-center text-center lg:col-span-8 lg:items-start lg:text-left">
              <div className="inline-flex items-center gap-2 text-[#FFC94A]">
                <GoldStar className="h-5 w-5" />
                <span className="font-['Baloo_2'] text-[1.125rem] font-bold uppercase tracking-wide">
                  Diversão pronta para a mesa
                </span>
              </div>

              <h3 className="font-['Baloo_2'] mt-2 text-[1.5rem] font-extrabold leading-tight text-[#FFF1D2] sm:text-[2rem]">
                É só imprimir os favoritos e reunir todo mundo
              </h3>

              <p className="mt-2.5 max-w-2xl text-[1rem] leading-relaxed text-[#FFF1D2]/90 sm:text-[1.0625rem]">
                {PRINTED_GAMES_COPY.description}
              </p>

              <div className="mt-5 w-full sm:w-auto">
                <BuyButton
                  id="printed-buy-button"
                  label={PRINTED_GAMES_COPY.ctaLabel}
                  onUnconfiguredClick={onUnconfiguredClick}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
