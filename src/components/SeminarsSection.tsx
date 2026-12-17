import { useState } from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RetroWindow } from './RetroWindow';
import { SectionHeading } from './SectionHeading';
import { iconTrophy, iconTrophyWebp } from '../assets';

type FilterMode = 'All' | 'In-Person' | 'via Zoom';

/**
 * Seminars & Trainings Section: Filterable log of conferences, competitions, and webinars.
 */
export function SeminarsSection() {
  const [filter, setFilter] = useState<FilterMode>('All');

  const filteredSeminars = portfolioData.seminars.filter((item) =>
    filter === 'All' ? true : item.mode === filter
  );

  return (
    <section
      id="seminars"
      aria-labelledby="seminars-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div id="seminars-heading">
        <SectionHeading
          eyebrow="C:\Users\Evelyn\Seminars"
          title="Seminars & Trainings"
          subtitle="Conferences, tech competitions, and workshops attended in 2026."
          icon={{ png: iconTrophy, webp: iconTrophyWebp, width: 45, height: 44 }}
        />
      </div>

      <RetroWindow
        title="seminars_2026.log"
        titleBarVariant="plum"
        badge={`${filteredSeminars.length} EVENTS`}
      >
        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filter seminars by attendance mode"
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          {(['All', 'In-Person', 'via Zoom'] as FilterMode[]).map((mode) => {
            const active = filter === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setFilter(mode)}
                className={`rounded-xl border-2 border-plum-900 px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                  active
                    ? 'bg-coral-400 text-plum-900 shadow-[2px_2px_0px_#3B1D5A]'
                    : 'bg-peach-100 text-plum-900 hover:bg-peach-200'
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>

        {/* Seminars Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filteredSeminars.map((seminar) => (
            <article
              key={seminar.id}
              className="flex flex-col justify-between rounded-xl border-2 border-plum-900 bg-peach-100/75 p-4 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border-[1.5px] border-plum-900 bg-lavender-300 px-2 py-0.5 font-mono text-[11px] font-medium text-plum-900">
                    <Award className="h-3 w-3" />
                    {seminar.category}
                  </span>
                  <span className="rounded-md border-[1.5px] border-plum-900 bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-plum-900">
                    {seminar.mode}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-plum-900">
                  {seminar.title}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-plum-900/20 pt-3 font-mono text-xs text-plum-900/85">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-coral-500" />
                  {seminar.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-coral-500" />
                  {seminar.venue}
                </span>
              </div>
            </article>
          ))}
        </div>
      </RetroWindow>
    </section>
  );
}
