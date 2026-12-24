import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const heading = useReveal<HTMLDivElement>();
  const list = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="bg-[#F4F4F2] py-20 text-[#111111] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            ref={heading.ref}
            className={`reveal-block lg:col-span-4 ${heading.visible ? 'is-visible' : ''}`}
          >
            <p className="mb-3 text-sm font-medium text-[#0F766E] sm:mb-4">FAQ</p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#111111]">
              Domande frequenti.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
              Risposte chiare su costi, tempi, proprietà del codice, GDPR e sicurezza
              informatica.
            </p>
          </div>

          <div
            ref={list.ref}
            className={`reveal-block border-t border-[#D6D6D3] lg:col-span-8 ${
              list.visible ? 'is-visible' : ''
            }`}
          >
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;
              return (
                <div key={item.question} className="border-b border-[#D6D6D3]">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0F766E] sm:gap-6 sm:py-6 cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold tracking-tight text-[#111111] sm:text-xl">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[#111111]" aria-hidden="true">
                      {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-5 pr-2 text-sm leading-relaxed text-[#525252] sm:pb-6 sm:pr-10 sm:text-[15px]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
