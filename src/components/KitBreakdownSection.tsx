import { KIT_BLOCKS } from '../data/salesPageData';
import { BuyButton } from './BuyButton';
import { RibbonBow } from './Ornaments';
import { Reveal } from './Reveal';

interface KitBreakdownSectionProps {
  onUnconfiguredClick: () => void;
}

export function KitBreakdownSection({ onUnconfiguredClick }: KitBreakdownSectionProps) {
  return (
    <section
      id="o-que-vem"
      className="relative bg-[#FAF4E4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex justify-center">
            <RibbonBow />
          </div>
          <h2 className="font-display text-[1.75rem] leading-[1.15] font-bold text-[#0B2B1D] sm:text-[2.25rem] lg:text-[2.625rem]">
            O que vem no Natal da Família Completo
          </h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-[#2B4537] sm:text-[1.0625rem]">
            Quatro blocos pensados para funcionar juntos na sua noite de Natal, seja na mesa da sala ou reunindo todo mundo em frente à TV.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:gap-6">
          {KIT_BLOCKS.map((block, idx) => (
            <Reveal key={block.id} delayMs={[0, 45, 85, 115][idx] ?? 0} className="flex">
              <article className="paper-card card-lift flex w-full flex-col overflow-hidden rounded-3xl border border-[#0B2B1D]/12">
                <div className="grid flex-1 gap-4 p-5 sm:grid-cols-12 sm:items-center sm:p-6">
                  <div className="sm:col-span-5">
                    <div
                      className="mx-auto w-full max-w-[200px] overflow-hidden rounded-2xl border border-[#0B2B1D]/12 bg-[#EFE4CA] shadow-sm sm:max-w-none"
                      style={{
                        aspectRatio:
                          block.id === 'cabine-fotos'
                            ? '740 / 524'
                            : block.id === 'minigames-digitais'
                              ? '9 / 14'
                              : '740 / 1047',
                      }}
                    >
                      <img
                        src={block.previewSrc}
                        alt={block.previewAlt}
                        width={block.previewWidth}
                        height={block.previewHeight}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col gap-2 sm:col-span-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-full bg-[#0B2B1D] px-2.5 py-0.5 text-[0.75rem] font-bold uppercase tracking-wide text-[#F3D792]">
                        {block.badge}
                      </span>
                      <span className="text-[0.875rem] font-bold text-[#9E1D24] tabular-nums">
                        {block.quantity}
                      </span>
                    </div>

                    <h3 className="font-display text-[1.25rem] font-bold leading-snug text-[#0B2B1D] sm:text-[1.375rem]">
                      {block.title}
                    </h3>

                    <p className="text-[1rem] leading-relaxed text-[#2B4537]">
                      {block.description}
                    </p>

                    <p className="mt-1 rounded-xl border border-[#DFB457]/40 bg-[#FAF4E4] px-3.5 py-2.5 text-[1rem] font-medium leading-snug text-[#10241A]">
                      {block.howItFits}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 text-center sm:mt-10">
          <BuyButton
            id="kit-buy-button"
            variant="crimson"
            onUnconfiguredClick={onUnconfiguredClick}
          />
          <p className="text-[1rem] font-medium text-[#2B4537]">
            Pagamento único · Entrega digital pelo WhatsApp
          </p>
        </div>
      </div>
    </section>
  );
}
