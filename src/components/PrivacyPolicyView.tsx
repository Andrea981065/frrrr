import { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, Mail, Phone, ShieldCheck } from 'lucide-react';
import { CONTACT, PRIVACY_SECTIONS } from '../data/content';

interface PrivacyPolicyViewProps {
  onBackHome: (sectionId?: string) => void;
}

export function PrivacyPolicyView({ onBackHome }: PrivacyPolicyViewProps) {
  const [activeId, setActiveId] = useState(PRIVACY_SECTIONS[0].id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    for (const section of PRIVACY_SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white text-[#111111]">
      {/* Intestazione scura editoriale */}
      <section className="dark-section bg-[#0E0E0E] pt-28 pb-14 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => onBackHome()}
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white sm:mb-10 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Torna al sito
          </button>

          <p className="mb-3 text-xs font-medium text-[#2DD4BF] sm:mb-4 sm:text-sm">
            Informativa legale · Aggiornata al {CONTACT.lastUpdated}
          </p>
          <h1 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
            Privacy e Cookie Policy
          </h1>

          <div className="mt-8 max-w-3xl border border-white/15 bg-[#161616] p-5 sm:mt-10 sm:p-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2DD4BF]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <span>In sintesi</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
              Abbiamo progettato questo sito per raccogliere il meno possibile — idealmente
              nulla. Non installa cookie, non esegue analytics di profilazione, non salva dati
              nel browser e non effettua richieste a server di terze parti. I soli dati coinvolti
              sono i log tecnici inevitabili dell’hosting e ciò che scegli spontaneamente di
              inviarci quando ci contatti.
            </p>
            <p className="mt-4 text-xs font-medium text-neutral-400">
              Nessun cookie · Nessun tracciamento · Font locali · Zero profilazione
            </p>
          </div>
        </div>
      </section>

      {/* Corpo documento con indice sticky */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <aside className="lg:col-span-4 xl:col-span-3" aria-label="Indice dell'informativa">
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 text-xs font-semibold text-[#525252] sm:mb-4">
                In questa pagina
              </p>
              <nav className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-[#E5E5E3] lg:px-0 lg:pb-0">
                {PRIVACY_SECTIONS.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`min-h-[44px] shrink-0 snap-start border border-[#E5E5E3] px-3.5 py-2 text-left text-xs font-medium transition-colors lg:border-x-0 lg:border-t-0 lg:border-b lg:px-0 lg:py-3 lg:text-sm cursor-pointer ${
                        isActive
                          ? 'bg-[#111111] text-white lg:bg-transparent lg:font-semibold lg:text-[#0F766E]'
                          : 'bg-white text-[#525252] hover:text-[#111111]'
                      }`}
                    >
                      <span className="tabular-nums">{section.number}</span> · {section.title}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          <article className="space-y-14 lg:col-span-8 xl:col-span-9 xl:pl-8">
            {PRIVACY_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-b border-[#E5E5E3] pb-12 last:border-b-0"
              >
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111111]">
                  <span className="mr-3 text-[#0F766E] tabular-nums">{section.number}.</span>
                  {section.title}
                </h2>
                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((text) => (
                    <p
                      key={text}
                      className="max-w-3xl text-sm leading-relaxed text-[#3F3F46] sm:text-[15px]"
                    >
                      {text}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#111111]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span className="max-w-3xl">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="mt-6 max-w-3xl border border-[#E5E5E3] bg-[#F4F4F2] p-5 text-sm leading-relaxed text-[#111111]">
                    {section.callout}
                  </div>
                )}

                {section.id === 's7' && (
                  <div className="mt-6 max-w-xl border border-[#E5E5E3] bg-[#F4F4F2] p-5">
                    <p className="font-display text-base font-semibold text-[#111111]">
                      Garante per la protezione dei dati personali
                    </p>
                    <p className="mt-1 text-sm text-[#525252]">
                      Piazza Venezia 11, 00187 Roma
                    </p>
                    <a
                      href="https://www.garanteprivacy.it"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:underline"
                    >
                      www.garanteprivacy.it
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </section>
            ))}

            {/* Box contatti titolare */}
            <div className="border border-[#E5E5E3] bg-[#F4F4F2] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#111111]">
                Contatta direttamente il titolare
              </h3>
              <p className="mt-2 text-sm text-[#525252]">
                Per richieste di accesso, rettifica, cancellazione o chiarimenti su questa
                informativa:
              </p>
              <div className="mt-6 flex flex-wrap gap-6 text-sm font-medium text-[#111111]">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#0F766E] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.emailPrivacyHref}
                  className="inline-flex items-center gap-2 break-all hover:text-[#0F766E]"
                >
                  <Mail className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onBackHome('contatti')}
                  className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] cursor-pointer"
                >
                  Torna alla pagina principale
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
