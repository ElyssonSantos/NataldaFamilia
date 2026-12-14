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
        'sticky-buy-bar fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#FFC94A]/65 bg-[#032719]/96 px-4 pt-2.5 shadow-[0_-12px_30px_-8px_rgba(0,0,0,0.65)] backdrop-blur-sm md:hidden',
        visible ? 'pointer-events-auto' : 'pointer-events-none',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0 shrink-0">
          <span className="block text-[0.75rem] font-bold uppercase tracking-wide text-[#FFF1D2]/85">
            {offerConfig.price.paymentType}
          </span>
          <span className="font-['Baloo_2'] block text-[1.35rem] leading-none font-extrabold text-[#FFC94A] tabular-nums">
            {offerConfig.price.formatted}
          </span>
        </div>

        <BuyButton
          id="sticky-mobile-buy-button"
          label="GARANTIR MEU KIT"
          pulse={false}
          className="flex-1 min-h-[48px] px-4 py-2.5 text-[0.9rem]"
          onUnconfiguredClick={onUnconfiguredClick}
        />
      </div>
    </div>
  );
}
