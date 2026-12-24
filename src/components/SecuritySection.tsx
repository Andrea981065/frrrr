import { useState } from 'react';
import { ArrowRight, Check, AlertTriangle } from 'lucide-react';
import { COMPARISON_ROWS, SECURITY_PILLARS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface SecuritySectionProps {
  onOpenPrivacy: () => void;
  onContactClick: () => void;
}

type ComparisonMode = 'cato' | 'standard';

export function SecuritySection({ onOpenPrivacy, onContactClick }: SecuritySectionProps) {
  const [mode, setMode] = useState<ComparisonMode>('cato');

  const heading = useReveal<HTMLDivElement>();
  const table = useReveal<HTMLDivElement>();

  return (
    <section id="sicurezza" className="dark-section bg-[#0E0E0E] py-20 text-white sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Intestazione editoriale centrata + pilastri */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Colonna sinistra centrata */}
          <div className="lg:col-span-5">
            <div
              ref={heading.ref}
              className={`reveal-block mx-auto max-w-xl text-center ${
                heading.visible ? 'is-visible' : ''
              }`}
            >
              <p className="mb-3 text-sm font-medium text-[#2DD4BF] sm:mb-4">
                Cosa ci differenzia davvero
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
                GDPR e cybersecurity integrati nel codice.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-neutral-300 sm:mt-6 sm:text-base">
                Generare una bella grafica oggi è facile per chiunque — ma un sito costruito
                senza competenze legali e di sicurezza può costarti oltre{' '}
                <strong className="font-semibold text-white">5.000 € di sanzioni GDPR</strong>{' '}
                o esporti ad attacchi hacker e alla perdita definitiva dei tuoi dati aziendali.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                Cato Enterprise unisce sviluppo web senior, motion design e ingegneria di
                conformità privacy e cybersecurity: ci occupiamo noi dell’intero perimetro, così
                lavori con la massima tranquillità.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-[#0E0E0E] transition-colors hover:bg-neutral-200 whitespace-nowrap sm:w-auto cursor-pointer"
                >
                  Leggi la Privacy Policy
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="nav-underline py-2.5 text-sm font-medium text-neutral-300 hover:text-white whitespace-nowrap cursor-pointer"
                >
                  Richiedi una verifica gratuita
                </button>
              </div>
            </div>
          </div>

          {/* Colonna destra: 3 pilastri a scorrimento */}
          <div className="space-y-10 lg:col-span-7 lg:space-y-12 lg:pl-8">
            {SECURITY_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="border-t border-white/15 pt-7 pb-3 sm:pt-8 sm:pb-4"
              >
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="font-display text-sm font-semibold text-[#2DD4BF] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
                  {pillar.summary}
                </p>
                {pillar.measures.length > 0 && (
                  <ul className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                    {pillar.measures.map((measure) => (
                      <li
                        key={measure}
                        className="flex items-start gap-2.5 text-sm leading-snug text-neutral-200"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                          aria-hidden="true"
                        />
                        <span>{measure}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Confronto interattivo: Sito improvvisato vs Cato Enterprise */}
        <div
          ref={table.ref}
          className={`reveal-block mt-16 border-t border-white/15 pt-12 sm:mt-24 sm:pt-16 ${
            table.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-sm font-medium text-[#2DD4BF]">Confronto diretto</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Un sito qualunque vs. un’architettura Cato Enterprise
              </h3>
            </div>

            {/* Controllo segmentato interattivo */}
            <div
              role="group"
              aria-label="Seleziona la prospettiva di confronto"
              className="grid w-full grid-cols-2 border border-white/15 bg-[#161616] p-1 sm:inline-flex sm:w-auto lg:shrink-0"
            >
              <button
                type="button"
                onClick={() => setMode('cato')}
                aria-pressed={mode === 'cato'}
                className={`min-h-[44px] px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:whitespace-nowrap cursor-pointer ${
                  mode === 'cato'
                    ? 'bg-white text-[#0E0E0E]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                Cato Enterprise
              </button>
              <button
                type="button"
                onClick={() => setMode('standard')}
                aria-pressed={mode === 'standard'}
                className={`min-h-[44px] px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:whitespace-nowrap cursor-pointer ${
                  mode === 'standard'
                    ? 'bg-white text-[#0E0E0E]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                Sito standard
              </button>
            </div>
          </div>

          {/* Vista schede impilate dedicata a telefoni (nessuno scroll orizzontale) */}
          <div className="mt-8 divide-y divide-white/12 border-y border-white/12 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.area} className="py-5">
                <h4 className="font-display text-base font-semibold text-white">
                  {row.area}
                </h4>
                <p className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300">
                  {mode === 'cato' ? (
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                  )}
                  <span>{mode === 'cato' ? row.catoProtection : row.standardRisk}</span>
                </p>
                <p className="mt-2.5 pl-6 text-xs font-medium text-neutral-400">
                  Impatto: {row.impactNote}
                </p>
              </div>
            ))}
          </div>

          {/* Tabella completa su tablet e desktop */}
          <div className="mt-10 hidden overflow-x-auto border border-white/12 md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/12 bg-[#161616] text-xs font-medium text-neutral-300">
                  <th className="w-[24%] px-6 py-4">Ambito tecnico</th>
                  <th className="w-[48%] px-6 py-4">
                    {mode === 'cato'
                      ? 'Approccio Cato Enterprise'
                      : 'Rischio sito non verificato'}
                  </th>
                  <th className="w-[28%] px-6 py-4">Impatto concreto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.area}
                    className="transition-colors duration-150 hover:bg-white/[0.03]"
                  >
                    <td className="px-6 py-5 align-top font-semibold text-white">
                      {row.area}
                    </td>
                    <td className="px-6 py-5 align-top leading-relaxed text-neutral-300">
                      <span className="inline-flex items-start gap-2.5">
                        {mode === 'cato' ? (
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                            aria-hidden="true"
                          />
                        ) : (
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                            aria-hidden="true"
                          />
                        )}
                        <span>
                          {mode === 'cato' ? row.catoProtection : row.standardRisk}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-5 align-top text-neutral-300">
                      {row.impactNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-neutral-400">
            Nota: le sanzioni GDPR dipendono dalla gravità e dalla natura della violazione
            accertata dall’Autorità Garante. Offriamo ingegneria tecnica conforme e
            documentazione trasparente; per adempimenti legali aziendali complessi lavoriamo
            in sinergia con il tuo consulente privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
