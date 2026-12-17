import { useEffect, useRef, useState } from 'react';
import { offerConfig } from '../config/offer';
import { buildCheckoutHref, trackInitiateCheckout } from '../lib/checkout';

interface ExitPopupProps {
  onUnconfiguredClick: () => void;
}

const SHOWN_KEY = 'nf-exit-popup-shown';
const CHECKOUT_CLICKED_KEY = 'nf-checkout-clicked';

/**
 * Popup de intenção de saída (uma vez por visita).
 * Desktop: mouse saindo pela parte superior da janela.
 * Mobile: 40 segundos na página ou rolagem rápida de volta ao topo.
 * Não aparece para quem já clicou em um botão de compra.
 */
export function ExitPopup({ onUnconfiguredClick }: ExitPopupProps) {
  const [visible, setVisible] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const shownRef = useRef(false);

  const search = typeof window !== 'undefined' ? window.location.search : '';
  const { isConfigured, href } = buildCheckoutHref(offerConfig.checkoutUrl, search);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const alreadyShown = () => {
      try {
        return (
          window.sessionStorage.getItem(SHOWN_KEY) === '1' ||
          window.sessionStorage.getItem(CHECKOUT_CLICKED_KEY) === '1'
        );
      } catch {
        return false;
      }
    };

    const show = () => {
      if (shownRef.current || alreadyShown()) return;
      shownRef.current = true;
      try {
        window.sessionStorage.setItem(SHOWN_KEY, '1');
      } catch {
        // sessionStorage indisponível: o popup ainda aparece uma vez nesta visita.
      }
      setVisible(true);
    };

    const markCheckoutClicked = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('a[data-checkout-configured="true"]')) {
        try {
          window.sessionStorage.setItem(CHECKOUT_CLICKED_KEY, '1');
        } catch {
          // Ignora: sem storage, o popup simplesmente pode aparecer depois.
        }
      }
    };
    document.addEventListener('click', markCheckoutClicked, true);

    // Desktop: intenção de saída pelo topo da janela.
    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 8) show();
    };
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    // Mobile: tempo na página.
    const timer = window.setTimeout(show, 40_000);

    // Mobile: rolagem rápida de volta ao topo depois de descer a página.
    let maxScrollY = 0;
    let maxScrollAt = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const now = Date.now();
      if (y > maxScrollY) {
        maxScrollY = y;
        maxScrollAt = now;
        return;
      }
      if (maxScrollY > 700 && y < 250 && now - maxScrollAt < 1500) {
        show();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.removeEventListener('click', markCheckoutClicked, true);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Carrega a arte só quando o popup vai aparecer (fora do carregamento inicial).
  useEffect(() => {
    if (!visible || imageSrc) return;
    let cancelled = false;
    import('../assets/exitPopupImage')
      .then((mod) => {
        if (!cancelled) setImageSrc(mod.EXIT_POPUP_IMAGE);
      })
      .catch(() => {
        // Sem a arte, o popup não bloqueia a página.
        if (!cancelled) setVisible(false);
      });
    return () => {
      cancelled = true;
    };
  }, [visible, imageSrc]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setVisible(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  if (!visible) return null;

  const close = () => setVisible(false);

  const handleBuyClick = () => {
    trackInitiateCheckout(offerConfig.productName, offerConfig.price.amount);
    close();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Espera! Não vá embora sem a diversão da ceia"
      onClick={close}
    >
      <div
        className="relative w-full max-w-[560px]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={close}
          className="pressable absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FFC94A] bg-[#032719] text-[1.25rem] font-extrabold text-[#FFF1D2] shadow-xl"
        >
          ×
        </button>

        {imageSrc ? (
          isConfigured && href ? (
            <a
              href={href}
              data-checkout-configured="true"
              onClick={handleBuyClick}
              aria-label="Quero garantir o meu — Natal da Família Completo por R$ 19,90"
              className="block overflow-hidden rounded-3xl border-2 border-[#FFC94A]/80 shadow-2xl"
            >
              <img
                src={imageSrc}
                alt="Espera! Não vá embora sem a diversão da ceia. 98 jogos para imprimir + 5 jogos na TV por R$ 19,90, com garantia de 7 dias."
                width={960}
                height={720}
                className="block h-auto w-full"
              />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                close();
                onUnconfiguredClick();
              }}
              aria-label="Quero garantir o meu — Natal da Família Completo por R$ 19,90"
              className="block w-full overflow-hidden rounded-3xl border-2 border-[#FFC94A]/80 shadow-2xl"
            >
              <img
                src={imageSrc}
                alt="Espera! Não vá embora sem a diversão da ceia. 98 jogos para imprimir + 5 jogos na TV por R$ 19,90, com garantia de 7 dias."
                width={960}
                height={720}
                className="block h-auto w-full"
              />
            </button>
          )
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-3xl border-2 border-[#FFC94A]/80 bg-[#032719] text-[#FFF1D2]">
            Carregando…
          </div>
        )}

        <button
          type="button"
          onClick={close}
          className="mt-3 block w-full text-center text-[0.875rem] font-medium text-[#FFF1D2]/80 underline underline-offset-2"
        >
          Não, obrigado(a) — vou deixar a ceia sem brincadeiras este ano
        </button>
      </div>
    </div>
  );
}
