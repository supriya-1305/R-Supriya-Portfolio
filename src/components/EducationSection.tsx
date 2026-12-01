import { Award, GraduationCap, Languages as LanguagesIcon, Users } from 'lucide-react';
import { EDUCATION, LANGUAGES, LEADERSHIP } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-[#D98278] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#025C60]">
            Academic Background &amp; Community
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141A24] sm:text-3xl [text-wrap:balance]">
            Education, Leadership &amp; Languages
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-6 lg:col-span-7">
            {EDUCATION.map((edu) => (
              <article
                key={edu.degree}
                className="rounded-xl border border-[#D98278] bg-[#FFF6F4] p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E29A91] bg-[#FBE7E4] text-[#039196]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#141A24]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#333C4A]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end shrink-0 pl-12 sm:pl-0">
                    <span className="font-mono text-xs font-semibold text-[#026C70] tabular-nums">
                      {edu.score}
                    </span>
                    <span className="mt-1 font-mono text-xs text-[#434D5B] tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                </div>

                <p className="mt-4 border-t border-[#EBD1CD] pt-3.5 text-xs sm:text-sm text-[#434D5B]">
                  {edu.focus}
                </p>
              </article>
            ))}
          </div>

          {/* Leadership & Languages Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <article className="rounded-xl border border-[#D98278] bg-[#FFF6F4] p-6">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E29A91] bg-[#FBE7E4] text-[#039196]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#141A24]">
                    {LEADERSHIP.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#026C70] tabular-nums">
                    {LEADERSHIP.tenure} · {LEADERSHIP.award}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#29313F]">
                {LEADERSHIP.summary}
              </p>

              <div className="mt-4 flex items-center gap-2 border-t border-[#EBD1CD] pt-3.5 text-xs font-semibold text-[#026C70]">
                <Award className="h-4 w-4 text-[#039196] shrink-0" aria-hidden="true" />
                <span>Recognized for Best Event Management</span>
              </div>
            </article>

            <article className="flex-1 rounded-xl border border-[#D98278] bg-[#FFF6F4] p-6">
              <div className="flex items-center gap-3 border-b border-[#EBD1CD] pb-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E29A91] bg-[#FBE7E4] text-[#039196]">
                  <LanguagesIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#141A24]">
                    Languages
                  </h3>
                  <p className="text-xs text-[#434D5B]">
                    Multilingual communication across teams
                  </p>
                </div>
              </div>

              <dl className="mt-4 divide-y divide-[#EBD1CD]">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <dt className="font-medium text-[#141A24]">{lang.name}</dt>
                    <dd className="font-mono text-xs font-medium text-[#026C70]">
                      {lang.level}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
