import { offerConfig } from '../config/offer';

export function Footer() {
  const hasSupport = Boolean(offerConfig.support?.href && offerConfig.support?.label);
  const hasLegalLinks = offerConfig.legalLinks.length > 0;

  return (
    <footer className="border-t border-[#0B2B1D]/12 bg-[#092217] px-4 pt-10 pb-28 text-[#D9E7D5] sm:px-6 md:pb-12 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-[1.25rem] font-bold text-[#FFFDF8]">
            {offerConfig.productName}
          </p>
          <p className="mt-1 text-[1rem] text-[#D9E7D5]/90">
            Entrega digital · Acesso enviado pelo WhatsApp após a confirmação do pagamento.
          </p>
        </div>

        {(hasSupport || hasLegalLinks) && (
          <div className="flex flex-wrap items-center gap-4 text-[0.9375rem]">
            {hasSupport && offerConfig.support && (
              <a
                href={offerConfig.support.href}
                className="inline-flex min-h-[44px] items-center font-medium text-[#F3D792] underline underline-offset-4"
              >
                {offerConfig.support.label}
              </a>
            )}
            {offerConfig.legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center font-medium text-[#FAF4E4] underline underline-offset-4"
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
