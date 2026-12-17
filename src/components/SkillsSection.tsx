import { Wrench, Edit3 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RetroWindow } from './RetroWindow';
import { SectionHeading } from './SectionHeading';
import { SparkleStar } from './PixelIcons';
import { iconCode, iconCodeWebp } from '../assets';

/**
 * Skills Section: Clearly marked editable starter chips grouped by category.
 */
export function SkillsSection() {
  const { skillsConfig } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div id="skills-heading">
        <SectionHeading
          eyebrow="C:\Users\Evelyn\Skills"
          title="Skills & Toolkit"
          subtitle="Technologies and tools I work with — ready to expand as I grow."
          icon={{ png: iconCode, webp: iconCodeWebp, width: 48, height: 31 }}
        />
      </div>

      <RetroWindow
        title="skills_stack.cfg"
        titleBarVariant="lavender"
        badge={skillsConfig.isEditablePlaceholder ? 'EDITABLE' : undefined}
      >
        {/* Clear Editable Placeholder Notice */}
        {skillsConfig.isEditablePlaceholder && (
          <div className="mb-6 flex flex-col items-start justify-between gap-2 rounded-xl border-2 border-dashed border-plum-900 bg-peach-100 px-4 py-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-xs font-medium text-plum-900 sm:text-sm">
              <Edit3 className="h-4 w-4 shrink-0 text-coral-500" />
              <span>{skillsConfig.helperNote}</span>
            </div>
            <span className="shrink-0 rounded-md border border-plum-900 bg-lavender-300 px-2 py-0.5 font-mono text-[11px] font-medium text-plum-900">
              Placeholder List
            </span>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {skillsConfig.groups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border-2 border-plum-900 bg-peach-100/60 p-4 sm:p-5"
            >
              <div className="mb-4 flex items-center gap-2">
                <Wrench className="h-4 w-4 text-coral-500" />
                <h3 className="font-display text-xl font-bold text-plum-900">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-plum-900 bg-surface px-3.5 py-2 font-mono text-xs font-medium text-plum-900 shadow-[2px_2px_0px_#3B1D5A] transition-transform hover:-translate-y-0.5 sm:text-sm"
                  >
                    <SparkleStar size={14} fill="#F79B95" />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RetroWindow>
    </section>
  );
}
