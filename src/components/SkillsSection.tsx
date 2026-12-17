import { Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RetroWindow } from './RetroWindow';
import { SectionHeading } from './SectionHeading';
import { SparkleStar } from './PixelIcons';
import { iconCode, iconCodeWebp } from '../assets';

const CHIP_STAR_COLORS = ['#F79B95', '#CDB8FF', '#F77870'];

/**
 * Skills Section: Technical stack & tools grouped by category.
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
          subtitle="Technologies and tools I use to build web apps and IoT dashboards."
          icon={{ png: iconCode, webp: iconCodeWebp, width: 48, height: 31 }}
        />
      </div>

      <RetroWindow title="skills_stack.cfg" titleBarVariant="lavender" badge="STACK">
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
                {group.items.map((skill, idx) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-plum-900 bg-surface px-3.5 py-2 font-mono text-xs font-medium text-plum-900 shadow-[2px_2px_0px_#3B1D5A] transition-transform hover:-translate-y-0.5 sm:text-sm"
                  >
                    <SparkleStar
                      size={14}
                      fill={CHIP_STAR_COLORS[idx % CHIP_STAR_COLORS.length]}
                    />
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
