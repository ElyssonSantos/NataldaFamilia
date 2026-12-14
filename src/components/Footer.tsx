import { offerConfig } from '../config/offer';

export function Footer() {
  const hasSupport = Boolean(offerConfig.support?.href && offerConfig.support?.label);
  const hasLegalLinks = offerConfig.legalLinks.length > 0;

  return (
    <footer className="border-t-2 border-[#FFC94A]/35 bg-[#021B11] px-4 pt-10 pb-28 text-[#FFF1D2] sm:px-6 md:pb-12 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-['Baloo_2'] text-[1.375rem] font-extrabold text-[#FFC94A]">
            {offerConfig.productName}
          </p>
          <p className="mt-1 text-[1rem] text-[#FFF1D2]/85">
            Entrega digital por e-mail após a confirmação do pagamento •
            Garantia de {offerConfig.guaranteeDays} dias.
          </p>
        </div>

        {(hasSupport || hasLegalLinks) && (
          <div className="flex flex-wrap items-center gap-4 text-[1rem]">
            {hasSupport && offerConfig.support && (
              <a
                href={offerConfig.support.href}
                className="inline-flex min-h-[44px] items-center font-bold text-[#FFC94A] underline underline-offset-4"
              >
                {offerConfig.support.label}
              </a>
            )}
            {offerConfig.legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center font-semibold text-[#FFF1D2] underline underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
