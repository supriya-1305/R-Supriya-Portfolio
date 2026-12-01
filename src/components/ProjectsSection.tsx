import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

type FilterCategory = 'All' | ProjectItem['category'];

const FILTER_OPTIONS: { label: string; value: FilterCategory }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'SOC & Threat Detection', value: 'SOC & Threat Detection' },
  { label: 'ML Security', value: 'ML Security' },
  { label: 'Cryptography', value: 'Cryptography' },
  { label: 'Full-Stack Web', value: 'Full-Stack Web' },
];

export default function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const visibleProjects =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedFilter);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="border-b border-[#D98278] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#025C60]">
              Featured Security Engineering
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141A24] sm:text-3xl [text-wrap:balance]">
              Selected Cybersecurity &amp; Systems Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#29313F]">
              Production-minded security labs and detection platforms spanning SIEM rule correlation, ML pipeline integrity, and applied cryptography.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D98278] bg-[#FFF6F4] p-1"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(opt.value)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#026C70] ${
                    active
                      ? 'bg-[#039196] text-white font-semibold'
                      : 'text-[#333C4A] hover:text-[#141A24]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            const hasImgError = imgErrors[project.id];

            return (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#D98278] bg-[#FFF6F4] transition-colors duration-150 hover:border-[#039196]"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open full case study for ${project.title}`}
                  className="group relative block aspect-video w-full overflow-hidden border-b border-[#E29A91] bg-[#141A24] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#026C70]"
                >
                  {!hasImgError ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141A24] to-[#0E131B] p-6 text-center">
                      <Shield className="h-9 w-9 text-[#2DD4BF]" aria-hidden="true" />
                      <span className="mt-2 font-display text-sm font-medium text-white">
                        {project.category}
                      </span>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#026C70] tabular-nums">
                      {project.metricBadge}
                    </p>

                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#141A24] [text-wrap:balance]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#333C4A]">
                      {isExpanded ? project.details : project.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="border-t border-[#EBD1CD] pt-4 font-mono text-xs font-medium text-[#434D5B]">
                      {project.techStack.join(' · ')}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#039196] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#02777B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141A24]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#333C4A] transition-colors duration-150 hover:text-[#026C70] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#026C70]"
                      >
                        <span>{isExpanded ? 'Less Details' : 'Quick Read'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
