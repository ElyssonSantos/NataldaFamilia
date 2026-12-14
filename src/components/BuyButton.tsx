import React from 'react';
import { offerConfig } from '../config/offer';
import { buildCheckoutHref } from '../lib/checkout';
import { ArrowRightIcon } from './Ornaments';

interface BuyButtonProps {
  label?: string;
  variant?: 'crimson' | 'gold';
  fullWidth?: boolean;
  className?: string;
  buttonRef?: React.Ref<HTMLAnchorElement>;
  onUnconfiguredClick?: () => void;
  id?: string;
}

export function BuyButton({
  label = `Comprar agora — ${offerConfig.price.formatted}`,
  variant = 'crimson',
  fullWidth = false,
  className = '',
  buttonRef,
  onUnconfiguredClick,
  id,
}: BuyButtonProps) {
  const search = typeof window !== 'undefined' ? window.location.search : '';
  const { isConfigured, href } = buildCheckoutHref(offerConfig.checkoutUrl, search);

  const variantClasses =
    variant === 'gold'
      ? 'bg-[#E5BD64] text-[#092217] cta-gold shadow-[0_8px_24px_-8px_rgba(229,189,100,0.55)]'
      : 'bg-[#9E1D24] text-[#FFFDF8] cta-primary shadow-[0_10px_26px_-8px_rgba(158,29,36,0.55)]';

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isConfigured) return;

    // Sem link configurado na Cakto: mantém a prévia navegável até a oferta final
    // e avisa no ambiente de desenvolvimento, sem redirecionar a links inventados.
    event.preventDefault();
    const target = document.getElementById('oferta-final');
    if (target) {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    onUnconfiguredClick?.();
  };

  return (
    <a
      ref={buttonRef}
      id={id}
      href={href}
      onClick={handleClick}
      data-checkout-configured={isConfigured ? 'true' : 'false'}
      className={[
        'pressable no-select-control inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-center text-[1rem] font-bold tracking-[-0.01em] tabular-nums',
        variantClasses,
        fullWidth ? 'w-full' : 'w-full sm:w-auto',
        className,
      ].join(' ')}
    >
      <span>{label}</span>
      <ArrowRightIcon className="shrink-0" />
    </a>
  );
}
