import { HOW_TO_RECEIVE_STEPS } from '../data/salesPageData';
import { ChristmasTitle } from './ChristmasTitle';
import { SectionGarlandDivider } from './Ornaments';

export function HowToReceiveSection() {
  return (
    <section
      id="como-receber"
      className="scene-pine-printed relative overflow-hidden pb-12 text-[#FFF1D2] sm:pb-16"
    >
      <SectionGarlandDivider tone="pine" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <ChristmasTitle
            as="h2"
            size="compact"
            surface="plaque"
            segments={[
              { text: 'Como', tone: 'green' },
              { text: 'receber', tone: 'red' },
              { text: 'seu kit', tone: 'green' },
            ]}
          />
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {HOW_TO_RECEIVE_STEPS.map((item) => (
            <li
              key={item.step}
              className="cream-card flex flex-col rounded-2xl border-2 border-[#FFC94A]/60 p-5 sm:p-6"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFC94A] bg-[#063B23] font-['Baloo_2'] text-[1.125rem] font-extrabold text-[#FFC94A] tabular-nums shadow-sm">
                {item.step}
              </div>
              <h3 className="font-['Baloo_2'] text-[1.25rem] font-extrabold leading-snug text-[#C51019]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[1rem] leading-relaxed text-[#032719]/90">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
