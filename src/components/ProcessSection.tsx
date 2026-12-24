import { PROCESS_STEPS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function ProcessSection() {
  const heading = useReveal<HTMLDivElement>();
  const list = useReveal<HTMLDivElement>();

  return (
    <section id="metodo" className="bg-[#F4F4F2] py-20 text-[#111111] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div
          ref={heading.ref}
          className={`reveal-block max-w-2xl ${heading.visible ? 'is-visible' : ''}`}
        >
          <p className="mb-3 text-sm font-medium text-[#0F766E] sm:mb-4">Il metodo</p>
          <h2 className="font-display text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#111111]">
            Dall’idea al lancio, senza sorprese.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#525252] sm:mt-5 sm:text-base">
            Un percorso lineare in quattro fasi: conosci sempre obiettivi, scadenze e stato di
            avanzamento del tuo progetto.
          </p>
        </div>

        <div
          ref={list.ref}
          className={`reveal-block mt-12 grid gap-8 border-t border-[#D6D6D3] pt-10 sm:mt-16 sm:grid-cols-2 sm:gap-10 sm:pt-12 lg:grid-cols-4 ${
            list.visible ? 'is-visible' : ''
          }`}
        >
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              style={{ transitionDelay: `${index * 60}ms` }}
              className="flex flex-col justify-between border-b border-[#D6D6D3] pb-8 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0"
            >
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[#111111] tabular-nums">
                  {step.number}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#111111] sm:mt-5">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                  {step.description}
                </p>
              </div>
              <p className="mt-5 border-t border-[#D6D6D3] pt-4 text-xs font-medium text-[#111111] sm:mt-6">
                {step.outcome}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
