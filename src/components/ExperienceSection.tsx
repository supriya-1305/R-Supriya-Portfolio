import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#D98278] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#025C60]">
            Professional Experience
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141A24] sm:text-3xl [text-wrap:balance]">
            Industry Internship &amp; Cloud Deployment
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#29313F]">
            Hands-on production delivery integrating full-stack workflows, analytical databases, and role-based access security on Azure Cloud.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[#D98278] bg-[#FFF6F4] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-[#EBD1CD] pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#141A24]">
                    {item.role}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#333C4A]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#026C70]">
                      <Briefcase className="h-4 w-4 text-[#039196] shrink-0" aria-hidden="true" />
                      {item.company}
                    </span>
                    <span className="text-[#B87C75]" aria-hidden="true">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#434D5B]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#026C70] tabular-nums shrink-0">
                  <Calendar className="h-3.5 w-3.5 text-[#039196] shrink-0" aria-hidden="true" />
                  <span>{item.period}</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {item.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#29313F]">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 rounded-xs bg-[#039196] shrink-0"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#EBD1CD] pt-5 font-mono text-xs text-[#434D5B]">
                <span className="text-[#697280]">Technologies:</span>
                {item.stack.map((tech, index) => (
                  <span key={tech} className="inline-flex items-center gap-3 text-[#141A24] font-medium">
                    <span>{tech}</span>
                    {index < item.stack.length - 1 && (
                      <span className="text-[#C7938D]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
