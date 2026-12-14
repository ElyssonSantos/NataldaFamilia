import { useState } from 'react';
import { FAQ_ITEMS } from '../data/salesPageData';
import { ChristmasTitle } from './ChristmasTitle';
import { ChevronIcon, SectionGarlandDivider } from './Ornaments';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="scene-emerald-gifts relative overflow-hidden pb-12 text-[#FFF1D2] sm:pb-16"
    >
      <SectionGarlandDivider tone="pine" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="text-center">
          <ChristmasTitle
            as="h2"
            size="compact"
            surface="plaque"
            segments={[
              { text: 'Perguntas', tone: 'green' },
              { text: 'frequentes', tone: 'red' },
            ]}
          />
        </div>

        <div className="cream-card mt-8 divide-y divide-[#063B23]/15 overflow-hidden rounded-3xl border-2 border-[#FFC94A]/70">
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
                    className="pressable flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-['Baloo_2'] text-[1.125rem] font-extrabold leading-snug text-[#063B23] sm:px-6"
                  >
                    <span>{item.question}</span>
                    <ChevronIcon
                      className={[
                        'shrink-0 text-[#C51019] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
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
                    <p className="px-5 pb-5 text-[1rem] leading-relaxed text-[#032719]/90 sm:px-6">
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
