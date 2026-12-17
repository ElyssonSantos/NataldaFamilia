import { useCallback, useEffect, useRef, useState } from 'react';
import { offerConfig } from './config/offer';
import { buildCheckoutHref } from './lib/checkout';
import { BonusSection } from './components/BonusSection';
import { DigitalGamesSection } from './components/DigitalGamesSection';
import { FaqSection } from './components/FaqSection';
import { FinalOfferSection } from './components/FinalOfferSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowToReceiveSection } from './components/HowToReceiveSection';
import { LightboxModal, type LightboxSlide } from './components/LightboxModal';
import { PrintedGamesSection } from './components/PrintedGamesSection';
import { StickyMobileBar } from './components/StickyMobileBar';
import { ExitPopup } from './components/ExitPopup';
export function App() {
  const heroCtaRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const finalCtaRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const [hasPassedHeroCta, setHasPassedHeroCta] = useState(false);
  const [isFinalOfferVisible, setIsFinalOfferVisible] = useState(false);
  const [checkoutNoticeVisible, setCheckoutNoticeVisible] = useState(false);

  const [lightboxState, setLightboxState] = useState<{
    slides: LightboxSlide[];
    index: number | null;
    ariaLabel: string;
  }>({
    slides: [],
    index: null,
    ariaLabel: 'Visualização ampliada',
  });

  const search = typeof window !== 'undefined' ? window.location.search : '';
  const checkoutResolution = buildCheckoutHref(offerConfig.checkoutUrl, search);
  useEffect(() => {
    const heroEl = heroCtaRef.current;
    const finalEl = finalCtaRef.current;
    if (!heroEl || !finalEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPastAbove = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        setHasPassedHeroCta(scrolledPastAbove);
      },
      { threshold: 0 },
    );

    const finalObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsFinalOfferVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    heroObserver.observe(heroEl);
    finalObserver.observe(finalEl);

    return () => {
      heroObserver.disconnect();
      finalObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!checkoutNoticeVisible) return;
    const id = window.setTimeout(() => setCheckoutNoticeVisible(false), 5000);
    return () => window.clearTimeout(id);
  }, [checkoutNoticeVisible]);

  // Inicializa Meta Pixel opcional se VITE_META_PIXEL_ID ou offerConfig.metaPixelId for preenchido
  useEffect(() => {
    const pixelId = offerConfig.metaPixelId.trim();
    if (!pixelId || typeof window === 'undefined' || window.fbq) return;

    const n: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      push?: unknown;
      loaded?: boolean;
      version?: string;
    } = function (...args: unknown[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue?.push(args);
      }
    };
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    window.fbq = n;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
    window.fbq('track', 'ViewContent', {
      content_ids: ['fjh4kgc'],
      content_name: 'Natal da Família Completo',
      content_type: 'product',
      currency: 'BRL',
      value: 18.91,
    });
  }, []);

  const handleOpenLightbox = useCallback(
    (slides: LightboxSlide[], startIndex: number, ariaLabel: string) => {
      setLightboxState({
        slides,
        index: startIndex,
        ariaLabel,
      });
    },
    [],
  );

  const handleOpenHeroBingo = useCallback(() => {
    handleOpenLightbox(
      [
        {
          src: '/natal-da-familia/bingo.webp',
          alt: 'Cartela 01 real do Bingo Natalino para imprimir.',
          title: 'Bingo Natalino — Cartela 01',
          caption: 'Uma das brincadeiras incluídas nos mais de 90 jogos para imprimir',
          width: 740,
          height: 1047,
        },
      ],
      0,
      'Prévia ampliada da cartela de Bingo Natalino',
    );
  }, [handleOpenLightbox]);

  const handleUnconfiguredClick = useCallback(() => {
    setCheckoutNoticeVisible(true);
  }, []);

  const showStickyMobileBar = hasPassedHeroCta && !isFinalOfferVisible;

  return (
    <div className="min-h-svh bg-[#032719] text-[#FFF1D2]">
      <main>
        {/* 1. Hero */}
        <HeroSection
          heroCtaRef={heroCtaRef}
          onOpenBingoPreview={handleOpenHeroBingo}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        {/* 2. Jogos para imprimir */}
        <PrintedGamesSection
          onOpenLightbox={handleOpenLightbox}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        {/* 3. Jogos digitais */}
        <DigitalGamesSection onUnconfiguredClick={handleUnconfiguredClick} />

        {/* 4. Bônus */}
        <BonusSection onOpenLightbox={handleOpenLightbox} />

        {/* 6. Oferta completa */}
        <FinalOfferSection
          finalCtaRef={finalCtaRef}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        {/* 7. Como receber */}
        <HowToReceiveSection />

        {/* 8. Perguntas frequentes */}
        <FaqSection />
      </main>

      {/* 9. Rodapé */}
      <Footer />

      <StickyMobileBar
        visible={showStickyMobileBar}
        onUnconfiguredClick={handleUnconfiguredClick}
      />

      {checkoutNoticeVisible && !checkoutResolution.isConfigured && (
        <div
          role="status"
          className="fixed right-4 bottom-24 z-50 max-w-xs rounded-2xl border-2 border-[#FFC94A]/70 bg-[#021B11] px-4 py-3 text-[0.9375rem] font-semibold text-[#FFF1D2] shadow-2xl md:bottom-6"
        >
          Checkout pendente de configuração. Informe a URL real da Cakto em{' '}
          <code className="text-[#FFC94A]">src/config/offer.ts</code> ou{' '}
          <code className="text-[#FFC94A]">VITE_CAKTO_CHECKOUT_URL</code>.
        </div>
      )}

      <ExitPopup onUnconfiguredClick={handleUnconfiguredClick} />

      <LightboxModal
        slides={lightboxState.slides}
        activeIndex={lightboxState.index}
        ariaLabel={lightboxState.ariaLabel}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
      />
    </div>
  );
}

export default App;
