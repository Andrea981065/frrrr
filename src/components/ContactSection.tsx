import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { CONTACT } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  onOpenPrivacy: () => void;
}

export function ContactSection({ onOpenPrivacy }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const block = useReveal<HTMLDivElement>();

  const copyValue = async (field: 'phone' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Clipboard non disponibile in alcuni contesti: i link tel/mailto restano sempre attivi.
    }
  };

  return (
    <section id="contatti" className="bg-white py-20 text-[#111111] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div
          ref={block.ref}
          className={`reveal-block grid gap-10 border-t border-[#111111] pt-12 sm:pt-14 lg:grid-cols-12 lg:items-start lg:gap-12 ${
            block.visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <p className="mb-3 text-sm font-medium text-[#0F766E] sm:mb-4">Contatti</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#111111]">
              Hai un progetto in mente?
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#525252] sm:mt-6 sm:text-base">
              Raccontacelo in due righe: ti rispondiamo entro 24 ore con una prima valutazione
              gratuita su sviluppo, conformità GDPR e sicurezza — senza alcun impegno.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={CONTACT.emailProjectHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F766E] whitespace-nowrap sm:w-auto"
              >
                Contattaci ora
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="nav-underline self-center py-2.5 text-sm font-medium text-[#525252] hover:text-[#111111] whitespace-nowrap sm:self-auto cursor-pointer"
              >
                Consulta la Privacy Policy
              </button>
            </div>
            <p className="mt-6 text-center text-xs text-[#525252] sm:text-left">
              Consulenza iniziale gratuita · Nessun impegno · Risposta entro 24 ore
            </p>
          </div>

          <div className="flex flex-col divide-y divide-[#E5E5E3] border-y border-[#E5E5E3] lg:col-span-6">
            {/* Telefono */}
            <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center sm:py-7">
              <a
                href={CONTACT.phoneHref}
                className="group flex items-start gap-3.5 text-[#111111] sm:gap-4"
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-[#E5E5E3] bg-[#F4F4F2] transition-colors group-hover:border-[#111111]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-[#525252]">Telefono</span>
                  <span className="mt-0.5 block font-display text-lg font-semibold tabular-nums group-hover:text-[#0F766E] sm:text-2xl">
                    {CONTACT.phoneDisplay}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyValue('phone', CONTACT.phoneDisplay)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 self-start border border-[#E5E5E3] px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] sm:self-center whitespace-nowrap cursor-pointer"
                aria-label="Copia numero di telefono"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    Copiato
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copia
                  </>
                )}
              </button>
            </div>

            {/* Email */}
            <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center sm:py-7">
              <a
                href={CONTACT.emailHref}
                className="group flex min-w-0 items-start gap-3.5 text-[#111111] sm:gap-4"
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-[#E5E5E3] bg-[#F4F4F2] transition-colors group-hover:border-[#111111]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-[#525252]">Email</span>
                  <span className="mt-0.5 block break-all font-display text-base font-semibold group-hover:text-[#0F766E] sm:text-xl lg:text-2xl">
                    {CONTACT.email}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyValue('email', CONTACT.email)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 self-start border border-[#E5E5E3] px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] sm:self-center whitespace-nowrap cursor-pointer"
                aria-label="Copia indirizzo email"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    Copiato
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copia
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
