import React from 'react';
import { offerConfig } from '../config/offer';
import { buildCheckoutHref, trackInitiateCheckout } from '../lib/checkout';
import { ArrowRightIcon } from './Ornaments';

interface BuyButtonProps {
  label: string;
  fullWidth?: boolean;
  pulse?: boolean;
  compact?: boolean;
  className?: string;
  buttonRef?: React.Ref<HTMLAnchorElement & HTMLButtonElement>;
  onUnconfiguredClick?: () => void;
  id?: string;
}

export function BuyButton({
  label,
  fullWidth = false,
  pulse = true,
  compact = false,
  className = '',
  buttonRef,
  onUnconfiguredClick,
  id,
}: BuyButtonProps) {
  const search = typeof window !== 'undefined' ? window.location.search : '';
  const { isConfigured, href } = buildCheckoutHref(offerConfig.checkoutUrl, search);

  const sizeClasses = compact
    ? 'min-h-[44px] gap-1.5 rounded-xl px-3.5 py-2 text-[0.8125rem] whitespace-nowrap'
    : 'min-h-[52px] gap-2.5 rounded-2xl px-6 py-3.5 text-[0.95rem] sm:text-[1rem]';

  const sharedClasses = [
    'push-buy-btn no-select-control inline-flex items-center justify-center text-center font-extrabold tracking-[0.02em] uppercase tabular-nums',
    sizeClasses,
    pulse ? 'push-buy-btn-pulse' : '',
    fullWidth ? 'w-full' : 'w-full sm:w-auto',
    className,
  ].join(' ');

  // Quando o checkout da Cakto está configurado, abre diretamente o link externo
  // preservando todas as UTMs, parâmetros de campanha e disparando o evento do Pixel.
  if (isConfigured && href) {
    return (
      <a
        ref={buttonRef as React.Ref<HTMLAnchorElement>}
        id={id}
        href={href}
        data-checkout-configured="true"
        onClick={() => trackInitiateCheckout(offerConfig.productName, offerConfig.price.amount)}
        className={sharedClasses}
      >
        <span>{label}</span>
        <ArrowRightIcon className="shrink-0" />
      </a>
    );
  }

  // Sem URL configurada ainda: nunca aponta para #oferta-final nem URL fictícia.
  return (
    <button
      ref={buttonRef as React.Ref<HTMLButtonElement>}
      id={id}
      type="button"
      data-checkout-configured="false"
      onClick={() => onUnconfiguredClick?.()}
      className={sharedClasses}
    >
      <span>{label}</span>
      <ArrowRightIcon className="shrink-0" />
    </button>
  );
}
