import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { TestimonialItem } from '../config/offer';
import { ChristmasTitle } from './ChristmasTitle';
import type { LightboxSlide } from './LightboxModal';
import { PauseIcon, PlayIcon, SectionGarlandDivider } from './Ornaments';

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number, ariaLabel: string) => void;
}

export function TestimonialsCarousel({
  items,
  onOpenLightbox,
}: TestimonialsCarouselProps) {
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDragged = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Garante pelo menos 6 cartões por metade da faixa para loop sem espaços em telas largas
  const halfTrackItems = useMemo(() => {
    if (!items || items.length === 0) return [];
    const base = items.map((item, originalIndex) => ({ item, originalIndex }));
    const repeated = [...base];
    while (repeated.length < 6) {
      repeated.push(...base);
    }
    return repeated;
  }, [items]);

  // Mantém a seção oculta enquanto não houver imagens reais cadastradas
  if (!items || items.length === 0) {
    return null;
  }

  const slides: LightboxSlide[] = items.map((item) => ({
    src: item.image,
    alt: item.alt,
    caption: item.caption,
  }));

  // Velocidade constante ~21 px/s (296 px por card incluindo espaçamento)
  const durationSeconds = Math.max(20, Math.round((halfTrackItems.length * 296) / 21));
  const isPaused = isUserPaused || isHovered || isTouching || prefersReducedMotion;

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsTouching(true);
    touchDragged.current = false;
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current !== null && e.touches.length === 1) {
      if (Math.abs(e.touches[0].clientX - touchStartX.current) > 8) {
        touchDragged.current = true;
      }
    }
  };

  const handleTouchEnd = () => {
    setIsTouching(false);
    touchStartX.current = null;
  };

  const renderCard = (
    entry: { item: TestimonialItem; originalIndex: number },
    keySuffix: string,
    isDuplicate: boolean,
  ) => {
    const { item, originalIndex } = entry;
    return (
      <figure
        key={`${originalIndex}-${keySuffix}`}
        aria-hidden={isDuplicate ? 'true' : undefined}
        className="cream-card snap-slide flex w-[272px] shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-[#FFC94A]/55 p-2 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)] sm:w-[290px]"
      >
        <button
          type="button"
          tabIndex={isDuplicate ? -1 : 0}
          onClick={() => {
            if (touchDragged.current) return;
            onOpenLightbox(slides, originalIndex, 'Ampliação do depoimento');
          }}
          aria-label={`Ampliar depoimento: ${item.alt}`}
          className="pressable relative block w-full overflow-hidden rounded-xl bg-white text-left"
          style={{ aspectRatio: '3 / 4' }}
        >
          {failedImages[originalIndex] ? (
            <div className="flex h-full w-full items-center justify-center p-4 text-center text-[1rem] text-[#032719]">
              {item.alt}
            </div>
          ) : (
            <img
              src={item.image}
              alt={isDuplicate ? '' : item.alt}
              loading="lazy"
              decoding="async"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [originalIndex]: true,
                }))
              }
              className="h-full w-full object-contain p-1"
            />
          )}
          <span className="absolute right-2.5 bottom-2.5 rounded-full bg-[#032719]/90 px-3 py-1 text-[0.8125rem] font-bold text-[#FFF1D2]">
            Ampliar
          </span>
        </button>

        {item.caption && (
          <figcaption className="px-2 pt-2.5 pb-1 text-[1rem] leading-snug font-semibold text-[#032719]">
            {item.caption}
          </figcaption>
        )}
      </figure>
    );
  };

  return (
    <section
      id="depoimentos"
      className="scene-pine-printed relative overflow-hidden pb-12 text-[#FFF1D2] sm:pb-16 lg:pb-20"
    >
      <SectionGarlandDivider tone="pine" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <ChristmasTitle
            as="h2"
            size="section"
            surface="plaque"
            segments={[
              { text: 'Quem já', tone: 'green' },
              { text: 'brincou,', tone: 'red' },
              { text: 'conta como foi!', tone: 'green' },
            ]}
          />

          <button
            type="button"
            onClick={() => setIsUserPaused((prev) => !prev)}
            aria-pressed={isUserPaused}
            className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FFC94A]/55 bg-[#032719]/85 px-4 py-2 text-[0.9375rem] font-bold text-[#FFF1D2]"
          >
            {isUserPaused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
            <span>{isUserPaused ? 'Retomar carrossel' : 'Pausar carrossel'}</span>
          </button>
        </div>

        {/* Faixa com máscara suave nas extremidades e suporte a arraste horizontal no celular */}
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          aria-label="Carrossel de depoimentos"
          className={[
            'marquee-mask mt-7 pb-3',
            prefersReducedMotion || isUserPaused
              ? 'snap-gallery'
              : 'overflow-x-auto touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          ].join(' ')}
        >
          {prefersReducedMotion || isUserPaused ? (
            items.map((item, idx) => renderCard({ item, originalIndex: idx }, `static-${idx}`, false))
          ) : (
            <div
              data-paused={isPaused ? 'true' : 'false'}
              style={{ ['--marquee-duration' as string]: `${durationSeconds}s` }}
              className="marquee-track gap-4"
            >
              {halfTrackItems.map((entry, idx) => renderCard(entry, `a-${idx}`, false))}
              {halfTrackItems.map((entry, idx) => renderCard(entry, `b-${idx}`, true))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
