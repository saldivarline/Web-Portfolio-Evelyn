import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RetroWindow } from './RetroWindow';
import { SectionHeading } from './SectionHeading';
import { iconGraduation, iconGraduationWebp } from '../assets';

/**
 * Education Timeline Section: Displays Tertiary, Secondary, and Primary schooling.
 */
export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div id="education-heading">
        <SectionHeading
          eyebrow="C:\Users\Evelyn\Education"
          title="Education"
          subtitle="Academic background from primary school through my BSIT degree."
          icon={{ png: iconGraduation, webp: iconGraduationWebp, width: 48, height: 36 }}
        />
      </div>

      <RetroWindow title="education.log" titleBarVariant="coral" badge="3 RECORDS">
        <ol className="relative space-y-5 border-l-[3px] border-plum-900 pl-5 sm:ml-2 sm:space-y-6 sm:pl-8">
          {portfolioData.education.map((edu, index) => (
            <li key={edu.id} className="relative">
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[33px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-[2.5px] border-plum-900 sm:-left-[45px] ${
                  index === 0 ? 'bg-coral-400' : 'bg-lavender-300'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5 text-plum-900" />
              </span>

              <div className="rounded-xl border-2 border-plum-900 bg-peach-100/75 p-4 transition-transform duration-150 hover:-translate-y-0.5 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg border-[1.5px] border-plum-900 bg-plum-900 px-2.5 py-0.5 font-mono text-xs font-medium text-peach-100">
                    {edu.level}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-plum-900 bg-surface px-2.5 py-0.5 font-mono text-xs text-plum-900">
                      <Calendar className="h-3 w-3" />
                      {edu.period}
                    </span>
                    <span
                      className={`rounded-lg border-[1.5px] border-plum-900 px-2.5 py-0.5 font-mono text-xs font-medium text-plum-900 ${
                        edu.statusBadge === 'Current'
                          ? 'bg-coral-300'
                          : 'bg-lavender-300'
                      }`}
                    >
                      {edu.statusBadge}
                    </span>
                  </div>
                </div>

                {edu.program && (
                  <h3 className="mt-3 font-display text-xl font-bold text-plum-900 sm:text-2xl">
                    {edu.program}
                  </h3>
                )}

                <p
                  className={`${
                    edu.program ? 'mt-1 text-base font-semibold' : 'mt-3 font-display text-xl font-bold sm:text-2xl'
                  } text-plum-900`}
                >
                  {edu.school}
                </p>

                <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-plum-900/80 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-coral-500" />
                  <span>{edu.location}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </RetroWindow>
    </section>
  );
}
