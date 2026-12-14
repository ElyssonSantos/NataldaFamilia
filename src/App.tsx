import { useCallback, useEffect, useRef, useState } from 'react';
import { offerConfig, type TestimonialItem } from './config/offer';
import { buildCheckoutHref } from './lib/checkout';
import { DemosSection } from './components/DemosSection';
import { FaqSection } from './components/FaqSection';
import { FinalOfferSection } from './components/FinalOfferSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { KitBreakdownSection } from './components/KitBreakdownSection';
import { LightboxModal, type LightboxSlide } from './components/LightboxModal';
import { StickyMobileBar } from './components/StickyMobileBar';
import { TestimonialsGallery } from './components/TestimonialsGallery';

const DEV_TESTIMONIALS_PREVIEW: TestimonialItem[] = [
  {
    image: '/natal-da-familia/bingo.webp',
    alt: 'Exemplo de imagem cadastrada para testar o carrossel de depoimentos',
    caption: 'Exemplo de prévia no modo de desenvolvimento',
  },
  {
    image: '/natal-da-familia/cabine-plaquinhas.webp',
    alt: 'Segundo exemplo de imagem para testar navegação e ampliação',
    caption: 'Segundo slide com legenda opcional no carrossel',
  },
];

const DEV_TESTIMONIALS_WORST_CASE: TestimonialItem[] = [
  {
    image: '/natal-da-familia/cabine-plaquinhas.webp',
    alt: 'Aleksandra Wiśniewska-Kowalczyk — print panorâmico com legenda longa para teste de quebra e truncamento',
    caption:
      'Aleksandra Wiśniewska-Kowalczyk comentou: jogamos o Bingo Natalino e o Quiz da Ceia com 14 pessoas na sala depois da sobremesa e todo mundo entrou na brincadeira sem precisar instalar nada na televisão.',
  },
  {
    image: '/nao-existe-404.webp',
    alt: 'Fallback acessível quando o print não carrega na rede',
    caption: undefined,
  },
];

export function App() {
  const heroCtaRef = useRef<HTMLAnchorElement>(null);
  const finalCtaRef = useRef<HTMLAnchorElement>(null);

  const [hasPassedHeroCta, setHasPassedHeroCta] = useState(false);
  const [isFinalOfferVisible, setIsFinalOfferVisible] = useState(false);
  const [devToastVisible, setDevToastVisible] = useState(false);

  const [lightboxState, setLightboxState] = useState<{
    slides: LightboxSlide[];
    index: number | null;
    ariaLabel: string;
  }>({
    slides: [],
    index: null,
    ariaLabel: 'Visualização ampliada',
  });

  const isDev = import.meta.env.DEV;
  const search = typeof window !== 'undefined' ? window.location.search : '';
  const checkoutResolution = buildCheckoutHref(offerConfig.checkoutUrl, search);
  const previewParam = isDev ? new URLSearchParams(search).get('preview_testimonials') : null;

  const activeTestimonials =
    previewParam === 'worst'
      ? DEV_TESTIMONIALS_WORST_CASE
      : previewParam === '1'
        ? DEV_TESTIMONIALS_PREVIEW
        : offerConfig.testimonials;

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
    if (!devToastVisible) return;
    const id = window.setTimeout(() => setDevToastVisible(false), 4500);
    return () => window.clearTimeout(id);
  }, [devToastVisible]);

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
          alt: 'Cartela 01 real do Bingo Natalino para imprimir em A4.',
          title: 'Bingo Natalino — Cartela 01',
          caption: 'Uma das páginas reais incluídas nos mais de 90 jogos em A4',
          width: 740,
          height: 1047,
        },
      ],
      0,
      'Prévia ampliada da cartela real de Bingo Natalino',
    );
  }, [handleOpenLightbox]);

  const handleUnconfiguredClick = useCallback(() => {
    if (isDev) {
      setDevToastVisible(true);
    }
  }, [isDev]);

  const showStickyMobileBar = hasPassedHeroCta && !isFinalOfferVisible;

  return (
    <div className="min-h-svh bg-[#FAF4E4] text-[#10241A]">
      {isDev && !checkoutResolution.isConfigured && (
        <div
          role="status"
          className="border-b border-[#DFB457]/40 bg-[#071E14] px-4 py-2 text-center text-[0.875rem] font-medium text-[#F3D792]"
        >
          Ambiente de desenvolvimento: cole o link real da Cakto em{' '}
          <code className="rounded bg-[#113B28] px-1.5 py-0.5 font-mono text-[0.8125rem] text-[#FFFDF8]">
            src/config/offer.ts
          </code>{' '}
          para ativar o checkout.
        </div>
      )}

      <main>
        <HeroSection
          heroCtaRef={heroCtaRef}
          onOpenBingoPreview={handleOpenHeroBingo}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        <DemosSection onOpenLightbox={handleOpenLightbox} />

        <KitBreakdownSection onUnconfiguredClick={handleUnconfiguredClick} />

        <HowItWorksSection />

        <TestimonialsGallery
          items={activeTestimonials}
          onOpenLightbox={handleOpenLightbox}
        />

        <FinalOfferSection
          finalCtaRef={finalCtaRef}
          onUnconfiguredClick={handleUnconfiguredClick}
        />

        <FaqSection />
      </main>

      <Footer />

      <StickyMobileBar
        visible={showStickyMobileBar}
        onUnconfiguredClick={handleUnconfiguredClick}
      />

      {isDev && devToastVisible && (
        <div
          role="status"
          className="fixed right-4 bottom-24 z-50 max-w-xs rounded-xl border border-[#DFB457]/50 bg-[#092217] px-4 py-3 text-[0.875rem] font-medium text-[#FFFDF8] shadow-xl md:bottom-6"
        >
          Checkout ainda não configurado. Preencha <code className="text-[#F3D792]">checkoutUrl</code> em{' '}
          <code className="text-[#F3D792]">src/config/offer.ts</code>.
        </div>
      )}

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
