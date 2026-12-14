import { COLORING_PREVIEWS, VIDEO_DEMOS } from '../data/salesPageData';
import { ChristmasTitle } from './ChristmasTitle';
import type { LightboxSlide } from './LightboxModal';
import { RibbonBow, SectionGarlandDivider } from './Ornaments';
import { VideoPreviewCard } from './VideoPreviewCard';

interface BonusSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number, ariaLabel: string) => void;
}

export function BonusSection({ onOpenLightbox }: BonusSectionProps) {
  const bonusSlides: LightboxSlide[] = [
    ...COLORING_PREVIEWS.map((item) => ({
      src: item.src,
      alt: item.alt,
      title: item.title,
      caption: item.subtitle,
      width: item.width,
      height: item.height,
    })),
    {
      src: '/natal-da-familia/cabine-plaquinhas.webp',
      alt: 'Folha com plaquinhas natalinas da cabine de fotos para imprimir e recortar.',
      title: 'Plaquinhas da Cabine de Fotos',
      caption: '24 peças para fotos: 16 plaquinhas com frases + 8 acessórios',
      width: 740,
      height: 524,
    },
    {
      src: '/natal-da-familia/cabine-familia.webp',
      alt: 'Família posando perto da árvore segurando plaquinhas recortadas da cabine.',
      title: 'Cabine de Fotos na ceia',
      caption: 'Exemplo de uso das plaquinhas recortáveis durante a noite de Natal',
      width: 562,
      height: 1000,
    },
  ];

  return (
    <section
      id="bonus"
      className="scene-emerald-gifts relative overflow-hidden pb-12 text-[#FFF1D2] sm:pb-16 lg:pb-20"
    >
      <SectionGarlandDivider tone="pine" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ChristmasTitle
            as="h2"
            size="section"
            surface="plaque"
            segments={[
              { text: 'E ainda tem', tone: 'green' },
              { text: 'presente', tone: 'red' },
              { text: 'de Natal!', tone: 'green' },
            ]}
          />
          <p className="mt-4 text-[1rem] leading-relaxed font-medium text-[#FFF1D2]/95 sm:text-[1.125rem]">
            Junto com os jogos, você também abre dois presentes especiais para encantar as crianças e registrar as fotos da família.
          </p>
        </div>

        {/* Composição compacta dos dois bônus em formato de caixa de presente */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Bônus 01: 40 desenhos para colorir */}
          <article className="cream-card relative flex flex-col justify-between rounded-3xl border-2 border-[#FFC94A] p-5 pt-7 sm:p-6 sm:pt-8 lg:col-span-7">
            <RibbonBow className="pointer-events-none absolute -top-4 left-6 h-8 w-12" />

            <div>
              <span className="inline-flex rounded-full bg-[#C51019] px-3 py-1 text-[0.8125rem] font-extrabold uppercase tracking-wide text-[#FFF1D2]">
                Bônus 01
              </span>
              <h3 className="font-['Baloo_2'] mt-2.5 text-[1.375rem] font-extrabold leading-tight text-[#063B23] sm:text-[1.625rem]">
                40 desenhos natalinos para colorir
              </h3>
              <p className="mt-1.5 text-[1rem] leading-relaxed text-[#032719]/85">
                Papai Noel, rena, boneco de neve, árvore e casinha de biscoito prontos para imprimir e divertir a criançada.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
              <div className="grid grid-cols-3 gap-2.5 sm:col-span-7">
                {COLORING_PREVIEWS.map((page, index) => (
                  <button
                    key={page.src}
                    type="button"
                    onClick={() =>
                      onOpenLightbox(bonusSlides, index, 'Desenhos natalinos para colorir')
                    }
                    className="pressable overflow-hidden rounded-xl border-2 border-[#063B23]/20 bg-white shadow-sm"
                    style={{ aspectRatio: `${page.width} / ${page.height}` }}
                  >
                    <img
                      src={page.src}
                      alt={page.alt}
                      width={page.width}
                      height={page.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>

              <div className="mx-auto w-full max-w-[200px] sm:col-span-5 sm:max-w-none">
                <VideoPreviewCard asset={VIDEO_DEMOS.coloring} compact />
              </div>
            </div>
          </article>

          {/* Bônus 02: Cabine de fotos com 24 peças recortáveis */}
          <article className="cream-card relative flex flex-col justify-between rounded-3xl border-2 border-[#FFC94A] p-5 pt-7 sm:p-6 sm:pt-8 lg:col-span-5">
            <RibbonBow className="pointer-events-none absolute -top-4 left-6 h-8 w-12" />

            <div>
              <span className="inline-flex rounded-full bg-[#08722D] px-3 py-1 text-[0.8125rem] font-extrabold uppercase tracking-wide text-[#FFF1D2]">
                Bônus 02
              </span>
              <h3 className="font-['Baloo_2'] mt-2.5 text-[1.375rem] font-extrabold leading-tight text-[#063B23] sm:text-[1.625rem]">
                Cabine de fotos com 24 peças recortáveis
              </h3>
              <p className="mt-1.5 text-[1rem] leading-relaxed text-[#032719]/85">
                Plaquinhas divertidas para recortar, segurar perto da árvore e deixar as fotos da noite ainda mais especiais.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-12 items-end gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(bonusSlides, 4, 'Cabine de fotos com 24 peças recortáveis')
                }
                aria-label="Ampliar cena da família com plaquinhas"
                className="pressable col-span-5 overflow-hidden rounded-2xl border-2 border-[#063B23]/25 bg-[#032719] shadow-md"
                style={{ aspectRatio: '562 / 1000' }}
              >
                <img
                  src="/natal-da-familia/cabine-familia.webp"
                  alt="Família sorrindo perto da árvore segurando plaquinhas da cabine de fotos."
                  width={562}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(bonusSlides, 3, 'Cabine de fotos com 24 peças recortáveis')
                }
                aria-label="Ampliar folha de plaquinhas da cabine"
                className="pressable col-span-7 flex flex-col overflow-hidden rounded-2xl border-2 border-[#063B23]/25 bg-white text-left shadow-md"
              >
                <div className="w-full" style={{ aspectRatio: '740 / 524' }}>
                  <img
                    src="/natal-da-familia/cabine-plaquinhas.webp"
                    alt="Folha com plaquinhas recortáveis para cabine de fotos natalina."
                    width={740}
                    height={524}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="border-t border-[#063B23]/15 px-3 py-2 text-[0.875rem] font-extrabold text-[#C51019]">
                  Toque para ampliar
                </span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
