import { useEffect, useState } from 'react';
import { CheckCircle2, Layers, Shield, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141A24]/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#D98278] bg-[#FFF6F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#EBD1CD] bg-[#FFF6F4]/95 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold text-[#026C70] truncate">
              {project.category} · Case Study
            </p>
            <h3
              id="project-modal-title"
              className="mt-0.5 font-display text-lg font-bold text-[#141A24] sm:text-xl truncate"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D98278] bg-[#FBE7E4] text-[#141A24] transition-colors hover:border-[#039196] hover:text-[#026C70] focus-visible:outline-2 focus-visible:outline-[#026C70] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="overflow-hidden rounded-lg border border-[#D98278] bg-[#141A24]">
            {!imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-[#141A24] to-[#0E131B] p-6 text-center">
                <Shield className="h-10 w-10 text-[#2DD4BF]" aria-hidden="true" />
                <p className="mt-3 font-display text-sm font-semibold text-white">
                  {project.title}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EBD1CD] pb-4">
            <span className="font-mono text-xs font-semibold text-[#026C70] tabular-nums">
              {project.metricBadge}
            </span>
            <span className="font-mono text-xs text-[#434D5B]">
              {project.techStack.join(' · ')}
            </span>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <h4 className="font-display text-sm font-semibold text-[#141A24]">
                Project Overview
              </h4>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#29313F]">
                {project.details}
              </p>
            </div>

            <div>
              <h4 className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#141A24]">
                <Layers className="h-4 w-4 text-[#039196]" aria-hidden="true" />
                <span>Architecture &amp; Implementation</span>
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.architectureHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#29313F]">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-xs bg-[#039196] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#141A24]">
                <CheckCircle2 className="h-4 w-4 text-[#026C70]" aria-hidden="true" />
                <span>Security Outcomes</span>
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.securityOutcomes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#29313F]">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-xs bg-[#026C70] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
