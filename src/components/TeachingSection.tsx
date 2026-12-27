import { BookOpen, Compass, Users } from 'lucide-react';
import {
  PORTFOLIO_CONTENT,
  type ApproachItem,
} from '../data/portfolioContent';
import { Reveal } from './Reveal';

function ApproachIcon({ icon }: { icon: ApproachItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-navy-800';
  if (icon === 'users') return <Users className={iconClass} aria-hidden="true" />;
  if (icon === 'compass') return <Compass className={iconClass} aria-hidden="true" />;
  return <BookOpen className={iconClass} aria-hidden="true" />;
}

export function TeachingSection() {
  return (
    <section
      id="teaching"
      className="border-y border-slate-200/80 bg-navy-50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-gold-600">
            <BookOpen className="h-4 w-4 text-gold-500" aria-hidden="true" />
            <span>{PORTFOLIO_CONTENT.teaching.sectionLabel}</span>
          </div>

          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-navy-900">
              {PORTFOLIO_CONTENT.teaching.heading}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              {PORTFOLIO_CONTENT.teaching.description}
            </p>
          </div>
        </Reveal>

        {/* Academic Subjects Grid */}
        <div className="mt-12">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-500">
            {PORTFOLIO_CONTENT.teaching.interestsHeading}
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTFOLIO_CONTENT.teaching.subjects.map((subject, idx) => (
              <Reveal key={subject.index} delayMs={idx * 60}>
                <article className="group h-full rounded-sm border border-slate-200 bg-white p-7 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-gold-400/70 hover:shadow-[0_10px_28px_-14px_rgba(11,27,51,0.14)]">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                    <span className="font-semibold text-gold-600">
                      {subject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{subject.level}</span>
                  </div>

                  <h4 className="mt-3 font-serif text-xl font-semibold text-navy-900 transition-colors duration-200 group-hover:text-navy-700">
                    {subject.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {subject.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Student-Focused Approach */}
        <div className="mt-16 border-t border-slate-200 pt-14">
          <Reveal>
            <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-500">
              {PORTFOLIO_CONTENT.teaching.approachHeading}
            </h3>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
            {PORTFOLIO_CONTENT.teaching.approach.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 70}>
                <div className="flex h-full flex-col">
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold-400/40 bg-white">
                    <ApproachIcon icon={pillar.icon} />
                  </div>
                  <h4 className="mt-5 font-serif text-lg font-semibold text-navy-900">
                    {pillar.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
