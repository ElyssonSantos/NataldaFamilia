import { HOW_IT_WORKS_STEPS } from '../data/salesPageData';
import { Reveal } from './Reveal';

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="border-y border-[#0B2B1D]/10 bg-[#FFFDF8] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-[0.875rem] font-bold tracking-wider uppercase text-[#9E1D24]">
            Entrega 100% digital
          </span>
          <h2 className="font-display mt-2 text-[1.75rem] leading-[1.15] font-bold text-[#0B2B1D] sm:text-[2.25rem]">
            Como funciona do pagamento até a ceia
          </h2>
          <p className="mt-2.5 text-[1rem] leading-relaxed text-[#2B4537]">
            Tudo em formato digital para sua família não depender de frete e imprimir somente o que quiser usar.
          </p>
        </div>

        <ol className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-6">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={[0, 50, 95][idx] ?? 0} className="flex">
              <li className="flex w-full flex-col rounded-2xl border border-[#0B2B1D]/12 bg-[#FAF4E4] p-5 sm:p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B2B1D] font-display text-[1.125rem] font-bold text-[#F3D792] tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-display text-[1.25rem] font-bold leading-snug text-[#0B2B1D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-[#2B4537]">
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
