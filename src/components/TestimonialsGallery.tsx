import { useRef, useState } from 'react';
import type { TestimonialItem } from '../config/offer';
import type { LightboxSlide } from './LightboxModal';
import { ChevronIcon } from './Ornaments';

interface TestimonialsGalleryProps {
  items: TestimonialItem[];
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number, ariaLabel: string) => void;
}

export function TestimonialsGallery({ items, onOpenLightbox }: TestimonialsGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  // Regra obrigatória: seção inteira oculta quando não houver prints autorizados
  if (!items || items.length === 0) {
    return null;
  }

  const slides: LightboxSlide[] = items.map((item) => ({
    src: item.image,
    alt: item.alt,
    caption: item.caption,
  }));

  const scrollToIndex = (nextIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(items.length - 1, nextIndex));
    setActiveSlide(bounded);

    const card = track.children[bounded] as HTMLElement | undefined;
    if (card) {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'start',
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const firstChild = track.children[0] as HTMLElement;
    const stepWidth = firstChild.offsetWidth + 16;
    if (stepWidth <= 0) return;
    const approxIndex = Math.round(track.scrollLeft / stepWidth);
    setActiveSlide(Math.max(0, Math.min(items.length - 1, approxIndex)));
  };

  return (
    <section
      id="depoimentos"
      className="border-b border-[#0B2B1D]/10 bg-[#EBF2E7] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <span className="inline-block text-[0.875rem] font-bold tracking-wider uppercase text-[#9E1D24]">
              Prints autorizados
            </span>
            <h2 className="font-display mt-1.5 text-[1.75rem] leading-[1.15] font-bold text-[#0B2B1D] sm:text-[2.125rem]">
              Quem já jogou com a família
            </h2>
          </div>

          {items.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="mr-1 text-[0.9375rem] font-semibold text-[#2B4537] tabular-nums">
                {activeSlide + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => scrollToIndex(activeSlide - 1)}
                disabled={activeSlide <= 0}
                aria-label="Depoimento anterior"
                className="pressable inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B2B1D]/20 bg-[#FFFDF8] text-[#0B2B1D] disabled:opacity-40"
              >
                <ChevronIcon className="rotate-90" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeSlide + 1)}
                disabled={activeSlide >= items.length - 1}
                aria-label="Próximo depoimento"
                className="pressable inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B2B1D]/20 bg-[#FFFDF8] text-[#0B2B1D] disabled:opacity-40"
              >
                <ChevronIcon className="-rotate-90" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="snap-gallery mt-6 pb-2"
          aria-label="Galeria manual de depoimentos no WhatsApp"
        >
          {items.map((item, idx) => (
            <figure
              key={`${item.image}-${idx}`}
              className="snap-slide paper-card flex w-[82%] max-w-[320px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#0B2B1D]/12 sm:w-[46%] lg:w-[31%]"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(slides, idx, 'Ampliação do print de depoimento')
                }
                className="pressable group relative block w-full overflow-hidden bg-[#FAF4E4] text-left"
                style={{ aspectRatio: '3 / 4' }}
                aria-label={`Ampliar depoimento: ${item.alt}`}
              >
                {failedImages[idx] ? (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center text-[0.9375rem] text-[#2B4537]">
                    {item.alt}
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [idx]: true,
                      }))
                    }
                    className="h-full w-full object-contain p-1.5"
                  />
                )}
                <span className="absolute right-3 bottom-3 rounded-full bg-[#0B2B1D]/88 px-3 py-1 text-[0.8125rem] font-semibold text-[#FFFDF8]">
                  Tocar para ampliar
                </span>
              </button>

              {item.caption && (
                <figcaption className="border-t border-[#0B2B1D]/10 px-4 py-3 text-[1rem] leading-snug text-[#2B4537]">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
