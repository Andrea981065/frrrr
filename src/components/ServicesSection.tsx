import { Monitor, Smartphone, Globe, Check } from 'lucide-react';
import { SERVICES, type ServiceKind } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const BAR_HEIGHTS_WEB = [38, 62, 48, 78, 56, 94, 72];
const BAR_HEIGHTS_DESKTOP = [52, 76, 44, 88, 66, 98, 70];

function ServiceMockup({ kind }: { kind: ServiceKind }) {
  if (kind === 'web') {
    return (
      <div
        className="flex h-56 items-center justify-center border border-[#E5E5E3] bg-[#F4F4F2] p-6 sm:h-64"
        aria-hidden="true"
      >
        <div className="w-full max-w-md border border-neutral-300 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5 border-b border-neutral-200 px-3.5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <div className="ml-2 h-2.5 flex-1 bg-neutral-100" />
          </div>
          <div className="p-4 sm:p-5">
            <div className="mb-2.5 h-3 w-2/3 bg-[#111111]" />
            <div className="mb-1.5 h-1.5 w-5/6 bg-neutral-200" />
            <div className="mb-5 h-1.5 w-1/2 bg-neutral-200" />
            <div className="flex h-16 items-end gap-2">
              {BAR_HEIGHTS_WEB.map((height, i) => (
                <div
                  key={height}
                  className="mock-bar flex-1 bg-[#111111]"
                  style={
                    {
                      height: `${height}%`,
                      '--bar-delay': `${i * 70}ms`,
                      backgroundColor: i === 5 ? '#0F766E' : '#111111',
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'mobile') {
    return (
      <div
        className="flex h-56 items-center justify-center border border-[#E5E5E3] bg-[#F4F4F2] p-6 sm:h-64"
        aria-hidden="true"
      >
        <div className="relative flex h-44 w-28 flex-col border-2 border-[#111111] bg-white p-2.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
          <div className="mx-auto mb-2.5 h-1 w-8 bg-neutral-300" />
          <div className="mb-2 h-8 w-full bg-[#111111]" />
          <div className="mb-1.5 h-6 w-full border border-[#0F766E]/40 bg-[#0F766E]/10" />
          <div className="mb-1.5 h-6 w-full bg-neutral-100" />
          <div className="mt-auto flex justify-around border-t border-neutral-200 pt-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex h-56 items-center justify-center border border-[#E5E5E3] bg-[#F4F4F2] p-6 sm:h-64"
      aria-hidden="true"
    >
      <div className="flex h-40 w-full max-w-sm flex-col border border-neutral-300 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 border-b border-neutral-200 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
        </div>
        <div className="grid flex-1 grid-cols-[28%_1fr]">
          <div className="flex flex-col gap-2 border-r border-neutral-200 p-3">
            <div className="h-2 w-4/5 bg-[#111111]" />
            <div className="h-1.5 w-3/5 bg-neutral-200" />
            <div className="h-1.5 w-full bg-neutral-200" />
            <div className="h-1.5 w-2/3 bg-neutral-200" />
            <div className="h-1.5 w-3/4 bg-neutral-200" />
          </div>
          <div className="flex flex-col p-3">
            <div className="mb-3 grid grid-cols-3 gap-2">
              <div className="h-6 bg-neutral-100" />
              <div className="h-6 border border-[#0F766E]/35 bg-[#0F766E]/10" />
              <div className="h-6 bg-neutral-100" />
            </div>
            <div className="mt-auto flex h-12 items-end gap-1.5">
              {BAR_HEIGHTS_DESKTOP.map((height, i) => (
                <div
                  key={height}
                  className="mock-bar flex-1"
                  style={
                    {
                      height: `${height}%`,
                      '--bar-delay': `${i * 70}ms`,
                      backgroundColor: i === 5 ? '#0F766E' : '#262626',
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceIcon({ kind }: { kind: ServiceKind }) {
  if (kind === 'web') return <Globe className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
  if (kind === 'mobile') return <Smartphone className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
  return <Monitor className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
}

export function ServicesSection() {
  const heading = useReveal<HTMLDivElement>();
  const webCard = useReveal<HTMLElement>();
  const mobileCard = useReveal<HTMLElement>();
  const desktopCard = useReveal<HTMLElement>();
  const refs = [webCard, mobileCard, desktopCard];

  return (
    <section id="servizi" className="bg-white py-20 text-[#111111] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div
          ref={heading.ref}
          className={`reveal-block grid gap-5 border-b border-[#E5E5E3] pb-10 sm:gap-6 sm:pb-12 lg:grid-cols-12 lg:items-end ${
            heading.visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="mb-3 text-sm font-medium text-[#0F766E] sm:mb-4">Servizi</p>
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#111111]">
              Un unico partner per ogni piattaforma.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#525252] sm:text-base lg:col-span-5 lg:pl-8">
            Dalla strategia iniziale alla pubblicazione, progettiamo e sviluppiamo ogni prodotto
            su misura — senza intermediari e con la sicurezza integrata nel codice.
          </p>
        </div>

        {/* Griglia editoriale responsiva: Siti Web ampio su tablet/desktop, Mobile e Desktop affiancati */}
        <div className="mt-12 grid gap-10 sm:mt-14 md:grid-cols-2 lg:gap-12">
          {SERVICES.map((service, index) => {
            const reveal = refs[index];
            const isPrimary = index === 0;
            return (
              <article
                key={service.id}
                ref={reveal.ref}
                style={{ '--reveal-delay': `${index * 70}ms` } as React.CSSProperties}
                className={`reveal-block group border-b border-[#E5E5E3] pb-10 ${
                  reveal.visible ? 'is-visible' : ''
                } ${
                  isPrimary
                    ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-14'
                    : 'flex flex-col md:border-b-0 md:pb-0'
                }`}
              >
                <div className={isPrimary ? 'lg:col-span-6' : ''}>
                  <ServiceMockup kind={service.id} />
                </div>

                <div className={`flex flex-col ${isPrimary ? 'lg:col-span-6' : ''}`}>
                  <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-[#E5E5E3] pb-4 lg:mt-0">
                    <div className="flex items-center gap-2.5">
                      <ServiceIcon kind={service.id} />
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl">
                        {service.number}. {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-medium text-[#525252]">
                    {service.platformLine}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                    {service.description}
                  </p>

                  <ul
                    className={`mt-6 grid gap-2.5 text-sm text-[#111111] ${
                      isPrimary ? 'sm:grid-cols-2 sm:gap-x-6' : ''
                    }`}
                  >
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
