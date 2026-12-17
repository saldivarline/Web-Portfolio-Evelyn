import { ExternalLink, Clock, FolderGit2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RetroWindow } from './RetroWindow';
import { SectionHeading } from './SectionHeading';
import { iconFolder, iconFolderWebp } from '../assets';

/**
 * Projects Section: Window-style cards with lazy-loaded previews,
 * tech stack chips, Live Demo links, and Coming Soon badges.
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div id="projects-heading">
        <SectionHeading
          eyebrow="C:\Users\Evelyn\Projects"
          title="Featured Projects"
          subtitle="Hands-on systems and web applications built during my BSIT journey."
          icon={{ png: iconFolder, webp: iconFolderWebp, width: 46, height: 38 }}
        />
      </div>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.projects.map((project, idx) => (
          <RetroWindow
            key={project.id}
            title={project.windowFile}
            titleBarVariant={idx % 3 === 0 ? 'plum' : idx % 3 === 1 ? 'lavender' : 'coral'}
            badge={project.comingSoon ? 'COMING SOON' : 'LIVE'}
            delay={idx * 0.06}
            className="h-full"
            bodyClassName="flex flex-1 flex-col justify-between p-5 sm:p-6"
          >
            <div>
              {/* Lazy-loaded project screenshot / preview illustration */}
              <div className="group relative overflow-hidden rounded-xl border-2 border-plum-900 bg-peach-100">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {project.comingSoon && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border-2 border-plum-900 bg-lavender-300 px-3 py-1 font-mono text-xs font-medium text-plum-900 shadow-[2px_2px_0px_#3B1D5A]">
                    <Clock className="h-3.5 w-3.5" />
                    Coming soon
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-wide text-coral-500">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-plum-900">
                    {project.title}
                  </h3>
                </div>
                <FolderGit2 className="mt-1 h-5 w-5 shrink-0 text-plum-900" />
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-plum-900/90 sm:text-base">
                {project.description}
              </p>

              {/* Tech Stack Tags */}
              <ul aria-label={`${project.title} technologies`} className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border-[1.5px] border-plum-900 bg-peach-100 px-2.5 py-1 font-mono text-xs font-medium text-plum-900"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-plum-900/20 pt-4">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-plum-900 bg-coral-400 px-4 py-2 font-mono text-xs font-medium text-plum-900 os-button-shadow hover:bg-coral-300 sm:text-sm"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border-2 border-plum-900 bg-lavender-300 px-4 py-2 font-mono text-xs font-medium text-plum-900 sm:text-sm">
                  <Clock className="h-4 w-4" />
                  <span>Coming soon — In Development</span>
                </span>
              )}
            </div>
          </RetroWindow>
        ))}
      </div>
    </section>
  );
}
