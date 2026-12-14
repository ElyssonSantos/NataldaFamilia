import { offerConfig } from '../config/offer';
import { BuyButton } from './BuyButton';

interface StickyMobileBarProps {
  visible: boolean;
  onUnconfiguredClick: () => void;
}

export function StickyMobileBar({ visible, onUnconfiguredClick }: StickyMobileBarProps) {
  return (
    <div
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={!visible}
      className={[
        'sticky-buy-bar fixed inset-x-0 bottom-0 z-40 border-t border-[#DFB457]/35 bg-[#092217]/96 px-4 pt-2.5 shadow-[0_-10px_28px_-8px_rgba(0,0,0,0.45)] backdrop-blur-sm md:hidden',
        visible ? 'pointer-events-auto' : 'pointer-events-none',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0 shrink-0">
          <span className="block text-[0.75rem] font-semibold uppercase tracking-wide text-[#D9E7D5]">
            {offerConfig.price.paymentType}
          </span>
          <span className="font-display block text-[1.25rem] leading-none font-bold text-[#F3D792] tabular-nums">
            {offerConfig.price.formatted}
          </span>
        </div>

        <BuyButton
          id="sticky-mobile-buy-button"
          label="Comprar agora"
          variant="gold"
          className="flex-1 px-4 text-[0.95rem]"
          onUnconfiguredClick={onUnconfiguredClick}
        />
      </div>
    </div>
  );
}
