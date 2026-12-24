import { STRENGTHS, TECHNOLOGIES } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function StrengthsSection() {
  const heading = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLDivElement>();
  const tech = useReveal<HTMLDivElement>();

  return (
    <section id="perche-noi" className="bg-white py-20 text-[#111111] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div
          ref={heading.ref}
          className={`reveal-block grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-end ${
            heading.visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="mb-3 text-sm font-medium text-[#0F766E] sm:mb-4">Perché noi</p>
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#111111]">
              Perché scegliere Cato Enterprise.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#525252] sm:text-base lg:col-span-5 lg:pl-8">
            Niente giri di parole: lavori direttamente con chi progetta, scrive il codice e
            protegge la tua infrastruttura.
          </p>
        </div>

        <div
          ref={grid.ref}
          className={`reveal-block mt-12 grid gap-x-8 gap-y-9 border-t border-[#E5E5E3] pt-10 sm:mt-16 sm:grid-cols-2 sm:gap-y-12 sm:pt-12 lg:grid-cols-3 lg:gap-x-10 ${
            grid.visible ? 'is-visible' : ''
          }`}
        >
          {STRENGTHS.map((item, idx) => (
            <div key={item.title} className="flex flex-col">
              <span className="text-xs font-medium text-[#525252] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#111111] sm:mt-3">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:mt-2.5 sm:text-[15px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div
          ref={tech.ref}
          className={`reveal-block mt-16 flex flex-col gap-4 border-t border-[#E5E5E3] pt-8 sm:mt-20 sm:gap-5 sm:pt-10 md:flex-row md:items-baseline md:justify-between ${
            tech.visible ? 'is-visible' : ''
          }`}
        >
          <p className="shrink-0 text-sm font-medium text-[#525252]">Tecnologie principali</p>
          <p className="max-w-3xl text-sm leading-relaxed text-[#111111] sm:text-[15px] md:text-right">
            {TECHNOLOGIES.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
