import { useState } from 'react';
import { FAQ_ITEMS } from '../data/salesPageData';
import { ChevronIcon } from './Ornaments';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="duvidas" className="bg-[#FAF4E4] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block text-[0.875rem] font-bold tracking-wider uppercase text-[#9E1D24]">
            Dúvidas frequentes
          </span>
          <h2 className="font-display mt-2 text-[1.75rem] leading-[1.15] font-bold text-[#0B2B1D] sm:text-[2.25rem]">
            Perguntas antes de comprar
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#0B2B1D]/12 overflow-hidden rounded-2xl border border-[#0B2B1D]/14 bg-[#FFFDF8] shadow-sm">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="pressable flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[1.0625rem] font-bold leading-snug text-[#0B2B1D] sm:px-6"
                  >
                    <span>{item.question}</span>
                    <ChevronIcon
                      className={[
                        'shrink-0 text-[#9E1D24] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
                        isOpen ? 'rotate-180' : 'rotate-0',
                      ].join(' ')}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen ? 'true' : 'false'}
                  className="accordion-content"
                >
                  <div className="accordion-inner">
                    <p className="px-5 pb-5 text-[1rem] leading-relaxed text-[#2B4537] sm:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
