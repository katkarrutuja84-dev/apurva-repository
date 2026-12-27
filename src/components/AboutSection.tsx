import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial introduction column */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-gold-600">
              <GraduationCap className="h-4 w-4 text-gold-500" aria-hidden="true" />
              <span>{PORTFOLIO_CONTENT.about.sectionLabel}</span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-navy-900">
              {PORTFOLIO_CONTENT.about.heading}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-navy-800 max-w-2xl">
              {PORTFOLIO_CONTENT.about.lead}
            </p>

            <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.75] text-slate-600 max-w-2xl">
              {PORTFOLIO_CONTENT.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Clean academic profile summary list with hairline dividers */}
          <Reveal delayMs={120} className="lg:col-span-5 lg:pt-12">
            <div className="border-t border-navy-900/15 pt-6">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-500">
                Profile Summary
              </h3>
              <dl className="mt-4 divide-y divide-slate-200 border-b border-slate-200">
                {PORTFOLIO_CONTENT.about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-sm font-medium text-navy-900">
                      {fact.label}
                    </dt>
                    <dd className="text-sm text-slate-600 sm:col-span-2">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                All bracketed entries are editable placeholders ready to be replaced with verified details.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
