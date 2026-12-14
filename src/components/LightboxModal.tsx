import React, { useEffect, useRef, useState } from 'react';
import { ChevronIcon, CloseIcon } from './Ornaments';

export interface LightboxSlide {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  ariaLabel?: string;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
  ariaLabel = 'Visualização ampliada do material',
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const [renderedIndex, setRenderedIndex] = useState<number | null>(activeIndex);
  const [state, setState] = useState<'open' | 'closed'>('closed');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen && activeIndex !== null) {
      triggerElementRef.current = document.activeElement as HTMLElement | null;
      setRenderedIndex(activeIndex);
      const frame = requestAnimationFrame(() => setState('open'));
      return () => cancelAnimationFrame(frame);
    }

    setState('closed');
    const timer = window.setTimeout(() => {
      setRenderedIndex(null);
      triggerElementRef.current?.focus?.();
    }, 170);
    return () => window.clearTimeout(timer);
  }, [isOpen, activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (slides.length <= 1 || activeIndex === null) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  if (renderedIndex === null || !slides[renderedIndex]) {
    return null;
  }

  const current = slides[renderedIndex];
  const hasMultiple = slides.length > 1;

  const goPrev = () => {
    onChangeIndex((renderedIndex - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    onChangeIndex((renderedIndex + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      data-state={state}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#071e14]/88 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-state={state}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="modal-panel relative flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border-2 border-[#FFC94A]/70 bg-[#FFF1D2] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#063B23]/15 px-4 py-3">
          <div className="min-w-0">
            {current.title && (
              <span className="block truncate font-['Baloo_2'] text-[1.125rem] font-extrabold text-[#063B23]">
                {current.title}
              </span>
            )}
            {hasMultiple && (
              <span className="block text-[0.875rem] font-semibold text-[#032719]/80 tabular-nums">
                {renderedIndex + 1} de {slides.length}
              </span>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização ampliada"
            className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#063B23]/20 bg-white text-[#063B23]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto overscroll-contain bg-[#032719]/10 p-3 sm:p-5">
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            className="max-h-[68svh] w-auto max-w-full rounded-lg object-contain shadow-md"
          />
        </div>

        {(current.caption || hasMultiple) && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#063B23]/15 bg-[#FFF1D2] px-4 py-3">
            <p className="min-w-0 flex-1 text-[1rem] leading-snug text-[#032719]">
              {current.caption ?? current.alt}
            </p>
            {hasMultiple && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Item anterior"
                  className="pressable inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#063B23]/20 bg-white text-[#063B23]"
                >
                  <ChevronIcon className="rotate-90" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próximo item"
                  className="pressable inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#063B23]/20 bg-white text-[#063B23]"
                >
                  <ChevronIcon className="-rotate-90" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
