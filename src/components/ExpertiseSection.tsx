import { useState } from 'react';
import { Award } from 'lucide-react';
import {
  PORTFOLIO_CONTENT,
  type ExpertiseCategory,
} from '../data/portfolioContent';
import { Reveal } from './Reveal';

type FilterOption = 'All Areas' | ExpertiseCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Areas',
  'Academic Interests',
  'Core Skills',
  'Specialization',
];

export function ExpertiseSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Areas');

  const visibleItems =
    activeFilter === 'All Areas'
      ? PORTFOLIO_CONTENT.expertise.items
      : PORTFOLIO_CONTENT.expertise.items.filter(
          (item) => item.category === activeFilter
        );

  return (
    <section id="expertise" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-gold-600">
            <Award className="h-4 w-4 text-gold-500" aria-hidden="true" />
            <span>{PORTFOLIO_CONTENT.expertise.sectionLabel}</span>
          </div>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-navy-900">
                {PORTFOLIO_CONTENT.expertise.heading}
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600">
                {PORTFOLIO_CONTENT.expertise.description}
              </p>
            </div>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter expertise areas"
            className="mt-8 inline-flex max-w-full flex-wrap items-center gap-1 rounded-sm border border-slate-200 bg-navy-50 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[38px] rounded-sm px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:bg-white hover:text-navy-900'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 50}>
              <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-gold-400/70">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-gold-600">
                    {item.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.note}</span>
                </div>

                <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-navy-900 transition-colors group-hover:text-navy-700">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
