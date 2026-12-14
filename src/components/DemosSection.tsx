import {
  COLORING_PREVIEWS,
  DIGITAL_MINIGAMES,
  PRINTED_GAME_PREVIEWS,
  VIDEO_DEMOS,
} from '../data/salesPageData';
import { CheckBadgeIcon, GoldStar } from './Ornaments';
import type { LightboxSlide } from './LightboxModal';
import { Reveal } from './Reveal';
import { VideoPreviewCard } from './VideoPreviewCard';

interface DemosSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number, ariaLabel: string) => void;
}

export function DemosSection({ onOpenLightbox }: DemosSectionProps) {
  const printedSlides: LightboxSlide[] = PRINTED_GAME_PREVIEWS.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.subtitle,
    width: item.width,
    height: item.height,
  }));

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
      alt: 'Folha A4 em paisagem com 4 plaquinhas da cabine de fotos para imprimir e recortar.',
      title: 'Plaquinhas da Cabine de Fotos',
      caption: 'Folha A4 paisagem para imprimir e recortar no tracejado',
      width: 740,
      height: 524,
    },
    {
      src: '/natal-da-familia/cabine-familia.webp',
      alt: 'Cena ilustrativa de família reunida diante da árvore segurando plaquinhas da cabine de fotos.',
      title: 'Cabine de Fotos na ceia',
      caption: 'Exemplo ilustrativo de uso das plaquinhas recortáveis na ceia',
      width: 562,
      height: 1000,
    },
  ];

  return (
    <section
      id="demonstracoes"
      className="mint-paper-section relative overflow-hidden border-b border-[#0B2B1D]/10 py-12 sm:py-16 lg:py-20"
    >
      {/* Fundo ilustrado sutil sem bloquear leitura nem gerar layout shift */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
        <source media="(min-width: 768px)" srcSet="/natal-da-familia/fundo-desktop.webp" />
        <img
          src="/natal-da-familia/fundo-mobile.webp"
          alt=""
          width={1440}
          height={810}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-bottom"
        />
      </picture>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0B2B1D]/15 bg-[#FFFDF8]/90 px-3.5 py-1 text-[0.8125rem] font-bold tracking-wide uppercase text-[#9E1D24]">
            <GoldStar className="h-3.5 w-3.5" />
            <span>Páginas e telas reais do material</span>
          </div>
          <h2 className="font-display text-[1.75rem] leading-[1.15] font-bold text-[#0B2B1D] sm:text-[2.25rem] lg:text-[2.625rem]">
            Veja o que se joga na mesa e o que vai direto para a tela
          </h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-[#2B4537] sm:text-[1.0625rem]">
            Nada de ideias genéricas: abaixo estão páginas reais dos PDFs em A4, a gravação do aplicativo dos minigames e os bônus da ceia.
          </p>
        </div>

        {/* Parte 1: 4 páginas reais dos jogos impressos (grid simétrico) + rolagem dos PDFs */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PRINTED_GAME_PREVIEWS.map((item, idx) => (
            <Reveal key={item.src} delayMs={[0, 45, 85, 115][idx] ?? 0} className="flex">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    printedSlides,
                    idx,
                    'Páginas reais dos jogos impressos em A4',
                  )
                }
                className="paper-card card-lift pressable group flex w-full flex-col overflow-hidden rounded-2xl border border-[#0B2B1D]/12 text-left"
              >
                <div
                  className="w-full overflow-hidden bg-[#FAF4E4]"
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
                <div className="flex flex-1 flex-col justify-between gap-2 p-3 sm:p-4">
                  <div>
                    <h3 className="font-display text-[1.0625rem] font-bold leading-snug text-[#0B2B1D] sm:text-[1.125rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[1rem] leading-snug text-[#2B4537]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="inline-block text-[0.875rem] font-bold text-[#9E1D24]">
                    Toque para ampliar
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Destaque equilibrado da rolagem em vídeo dos PDFs */}
        <div className="paper-card mt-8 overflow-hidden rounded-3xl border border-[#0B2B1D]/12 p-5 sm:p-7 lg:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="mx-auto w-full max-w-[260px] lg:col-span-4">
              <VideoPreviewCard asset={VIDEO_DEMOS.printed} compact />
            </div>
            <div className="lg:col-span-8">
              <span className="inline-flex rounded-full bg-[#9E1D24]/10 px-3 py-1 text-[0.8125rem] font-bold text-[#9E1D24]">
                Mais de 90 jogos de Natal para imprimir em A4
              </span>
              <h3 className="font-display mt-3 text-[1.5rem] leading-tight font-bold text-[#0B2B1D] sm:text-[1.875rem]">
                Folheie os PDFs prontos antes de colocar na mesa
              </h3>
              <p className="mt-2.5 text-[1rem] leading-relaxed text-[#2B4537] sm:text-[1.0625rem]">
                {VIDEO_DEMOS.printed.description} Cada família pode imprimir apenas as páginas escolhidas, no papel comum A4 de casa.
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <li className="flex items-start gap-2">
                  <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <span className="text-[1rem] font-medium text-[#10241A]">
                    Diagramação limpa em folha A4
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <span className="text-[1rem] font-medium text-[#10241A]">
                    Imprima só os jogos que quiser
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Parte 2: Gravação real do app dos 5 minigames digitais */}
        <div className="paper-card mt-8 overflow-hidden rounded-3xl border border-[#0B2B1D]/12 p-5 sm:mt-10 sm:p-8 lg:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="mx-auto w-full max-w-[275px] sm:max-w-[300px] lg:col-span-4">
              <div className="rounded-[28px] border-[6px] border-[#0B2B1D] bg-[#0B2B1D] p-1.5 shadow-[0_22px_45px_-14px_rgba(11,43,29,0.45)]">
                <VideoPreviewCard
                  asset={VIDEO_DEMOS.app}
                  compact
                  className="rounded-[22px] border-0 shadow-none"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full bg-[#0B2B1D] px-3 py-1 text-[0.8125rem] font-bold tracking-wide uppercase text-[#F3D792]">
                5 minigames digitais no app
              </span>
              <h3 className="font-display mt-3 text-[1.5rem] leading-tight font-bold text-[#0B2B1D] sm:text-[2rem]">
                Quiz da Ceia, cronômetro e placar sem precisar instalar nada na TV
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-[#2B4537] sm:text-[1.0625rem]">
                Na gravação ao lado você vê a tela real do aplicativo: marque uma alternativa no Quiz, dispare o cronômetro de 30 ou 60 segundos e some os pontos das equipes no celular — ou{' '}
                <strong className="font-bold text-[#0B2B1D]">
                  jogue na TV com o modo de apresentação
                </strong>{' '}
                espelhando a tela na sala.
              </p>

              <ul className="mt-5 grid gap-2.5 sm:gap-3">
                {DIGITAL_MINIGAMES.map((gameName) => (
                  <li key={gameName} className="flex items-start gap-2.5">
                    <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0" />
                    <span className="text-[1rem] font-medium leading-snug text-[#10241A]">
                      {gameName}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Parte 3: Bônus da ceia — Caderno de 40 desenhos + Cabine de fotos */}
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Caderno para colorir */}
          <div className="paper-card flex flex-col justify-between rounded-3xl border border-[#0B2B1D]/12 p-5 sm:p-6 lg:col-span-7">
            <div>
              <span className="inline-flex rounded-full bg-[#9E1D24]/10 px-3 py-1 text-[0.8125rem] font-bold text-[#9E1D24]">
                Bônus 1 · 40 desenhos para colorir
              </span>
              <h3 className="font-display mt-2.5 text-[1.375rem] font-bold leading-snug text-[#0B2B1D] sm:text-[1.625rem]">
                Páginas A4 com traço limpo para colorir antes ou depois da ceia
              </h3>
              <p className="mt-2 text-[1rem] leading-relaxed text-[#2B4537]">
                Imprima quantas cópias quiser para as crianças e para quem gosta de pintar em família enquanto a mesa se organiza.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
              <div className="flex flex-col gap-3 sm:col-span-7">
                <div className="grid grid-cols-3 gap-2.5">
                  {COLORING_PREVIEWS.map((page, index) => (
                    <button
                      key={page.src}
                      type="button"
                      onClick={() =>
                        onOpenLightbox(
                          bonusSlides,
                          index,
                          'Desenhos para colorir e cabine de fotos',
                        )
                      }
                      className="pressable card-lift overflow-hidden rounded-xl border border-[#0B2B1D]/15 bg-white"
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
                <p className="text-[1rem] leading-snug text-[#2B4537]">
                  Toque em qualquer folha para ampliar ou aperte o play ao lado para folhear mais desenhos.
                </p>
              </div>

              <div className="mx-auto w-full max-w-[230px] sm:col-span-5 sm:max-w-none">
                <VideoPreviewCard asset={VIDEO_DEMOS.coloring} compact />
              </div>
            </div>
          </div>

          {/* Cabine de fotos */}
          <div className="paper-card flex flex-col justify-between rounded-3xl border border-[#0B2B1D]/12 p-5 sm:p-6 lg:col-span-5">
            <div>
              <span className="inline-flex rounded-full bg-[#1A4D36]/12 px-3 py-1 text-[0.8125rem] font-bold text-[#1A4D36]">
                Bônus 2 · Cabine com 24 peças recortáveis
              </span>
              <h3 className="font-display mt-2.5 text-[1.375rem] font-bold leading-snug text-[#0B2B1D] sm:text-[1.625rem]">
                Plaquinhas recortáveis para as fotos perto da árvore
              </h3>
              <p className="mt-2 text-[1rem] leading-relaxed text-[#2B4537]">
                Recorte as plaquinhas em A4, prenda em canudos ou palitos e garanta retratos divertidos com toda a família.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-12 items-end gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    bonusSlides,
                    4,
                    'Desenhos para colorir e cabine de fotos',
                  )
                }
                aria-label="Ampliar cena ilustrativa da família com plaquinhas da cabine"
                className="pressable card-lift col-span-5 overflow-hidden rounded-2xl border border-[#0B2B1D]/15 bg-[#0B2B1D]"
                style={{ aspectRatio: '562 / 1000' }}
              >
                <img
                  src="/natal-da-familia/cabine-familia.webp"
                  alt="Família sorrindo diante da árvore de Natal segurando plaquinhas da cabine de fotos."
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
                  onOpenLightbox(
                    bonusSlides,
                    3,
                    'Desenhos para colorir e cabine de fotos',
                  )
                }
                aria-label="Ampliar folha A4 das plaquinhas da cabine de fotos"
                className="pressable card-lift col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[#0B2B1D]/15 bg-white text-left"
              >
                <div className="w-full" style={{ aspectRatio: '740 / 524' }}>
                  <img
                    src="/natal-da-familia/cabine-plaquinhas.webp"
                    alt="Folha A4 paisagem com 4 plaquinhas natalinas para recortar."
                    width={740}
                    height={524}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="border-t border-[#0B2B1D]/10 px-3 py-2.5 text-[0.875rem] font-bold text-[#9E1D24]">
                  Ver folha A4 ampliada
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
