import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { VISIBILITY_DISCIPLINES } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface VisibilitySectionProps {
  onContactClick: () => void;
}

export function VisibilitySection({ onContactClick }: VisibilitySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(VISIBILITY_DISCIPLINES[0].id);
  const headerReveal = useReveal<HTMLDivElement>();
  const showcaseReveal = useReveal<HTMLDivElement>();
  const gridReveal = useReveal<HTMLDivElement>();

  const active =
    VISIBILITY_DISCIPLINES.find((item) => item.id === selectedId) ?? VISIBILITY_DISCIPLINES[0];

  return (
    <section
      id="visibilita"
      className="dark-section bg-[#0E0E0E] py-20 text-white sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Intestazione editoriale */}
        <div
          ref={headerReveal.ref}
          className={`reveal-block ${headerReveal.visible ? 'is-visible' : ''} flex flex-col justify-between gap-8 border-b border-white/12 pb-12 lg:flex-row lg:items-end lg:pb-16`}
        >
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#2DD4BF] uppercase">
              Visibilità · Ricerca · AI
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Essere online non basta.
              <br />
              La cosa più importante è farsi trovare.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-neutral-300 sm:text-base">
            Puoi avere un sito veloce, curato e protetto, ma se non appare quando le persone cercano
            su Google, chiedono a un’AI o guardano su una mappa, resta invisibile. Per questo SEO,
            GEO e le altre discipline di visibilità sono il cuore di ciò che costruiamo.
          </p>
        </div>

        {/* Selettore interattivo fluido con dettaglio approfondito */}
        <div
          ref={showcaseReveal.ref}
          className={`reveal-block ${showcaseReveal.visible ? 'is-visible' : ''} mt-12 lg:mt-16`}
        >
          <div
            role="tablist"
            aria-label="Discipline di visibilità online"
            className="flex gap-1 overflow-x-auto border-b border-white/12 pb-px sm:gap-2"
          >
            {VISIBILITY_DISCIPLINES.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${item.id}`}
                  id={`tab-${item.id}`}
                  onClick={() => setSelectedId(item.id)}
                  className={`relative flex min-h-[48px] shrink-0 items-baseline gap-2.5 px-4 py-3 text-left transition-colors duration-200 cursor-pointer sm:px-5 ${
                    isSelected ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <span className="text-xs font-medium text-[#2DD4BF] tabular-nums">
                    {item.number}
                  </span>
                  <span className="font-display text-base font-semibold whitespace-nowrap sm:text-lg">
                    {item.acronym}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[#2DD4BF] transition-transform duration-250 ease-out origin-left ${
                      isSelected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            className="tab-panel-enter grid gap-10 border-b border-white/12 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
          >
            {/* Colonna sinistra: identità della disciplina */}
            <div className="lg:col-span-5">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  {active.acronym}
                </span>
                <span className="text-sm font-medium text-[#2DD4BF] tabular-nums">
                  {active.number} / 05
                </span>
              </div>

              <p className="mt-3 text-sm font-medium text-neutral-300 sm:text-base">
                {active.fullName}
              </p>

              <p className="mt-6 max-w-md font-display text-xl font-medium leading-snug text-white sm:text-2xl">
                {active.tagline}
              </p>

              <div className="mt-8 border-t border-white/12 pt-5">
                <p className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                  Dove ti rende visibile
                </p>
                <p className="mt-2 text-sm font-medium text-[#2DD4BF]">{active.whereItAppears}</p>
              </div>
            </div>

            {/* Colonna destra: cos'è, perché conta e cosa curiamo */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                    Cos’è
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200 sm:text-[15px]">
                    {active.whatIsIt}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                    Perché è decisiva
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200 sm:text-[15px]">
                    {active.whyCrucial}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/12 pt-7">
                <h3 className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                  Cosa curiamo in pratica
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-3.5">
                  {active.practices.map((practice) => (
                    <li
                      key={practice}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                        aria-hidden="true"
                      />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Panoramica completa leggibile scorrendo senza clic obbligatori */}
        <div
          ref={gridReveal.ref}
          className={`reveal-block ${gridReveal.visible ? 'is-visible' : ''} mt-14 lg:mt-20`}
        >
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Tutte le leve lavorano insieme
            </h3>
            <p className="text-sm text-neutral-400">
              Cinque discipline complementari per coprire ogni modo in cui i clienti cercano oggi.
            </p>
          </div>

          <div className="grid gap-px bg-white/12 sm:grid-cols-2 lg:grid-cols-3">
            {VISIBILITY_DISCIPLINES.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex h-full flex-col justify-between p-6 text-left transition-colors duration-200 cursor-pointer sm:p-8 ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-white'
                      : 'bg-[#0E0E0E] text-neutral-200 hover:bg-[#151515]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-xl font-semibold text-white">
                        {item.acronym}
                      </span>
                      <span className="text-xs font-medium text-[#2DD4BF] tabular-nums">
                        {item.number}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-400">{item.fullName}</p>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                      {item.tagline}.
                    </p>
                  </div>

                  <span
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                      isSelected ? 'text-[#2DD4BF]' : 'text-neutral-400'
                    }`}
                  >
                    {isSelected ? 'In evidenza sopra' : 'Approfondisci'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}

            {/* Sesto riquadro editoriale per chiudere la griglia 3×2 con messaggio di sintesi */}
            <div className="flex flex-col justify-between bg-[#141414] p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#2DD4BF] uppercase">
                  Il risultato concreto
                </p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug text-white">
                  Un sito costruito per essere trovato da persone e intelligenze artificiali.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  Ogni progetto Cato Enterprise nasce già ordinato tecnicamente per SEO, GEO, AEO,
                  ricerca locale ed esperienza utente.
                </p>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-[#2DD4BF] pb-1 text-sm font-semibold text-white transition-colors hover:text-[#2DD4BF] cursor-pointer"
              >
                Migliora la tua visibilità
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
