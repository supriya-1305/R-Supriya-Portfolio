import { useState } from 'react';
import { Code2, Cloud, ShieldAlert, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof ShieldAlert> = {
  'cybersecurity-soc': ShieldAlert,
  'security-tools': Terminal,
  'fullstack-cloud': Cloud,
  'programming-core': Code2,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="border-b border-[#D98278] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#025C60]">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141A24] sm:text-3xl [text-wrap:balance]">
              Cybersecurity &amp; Engineering Skills Matrix
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#29313F]">
              Organized with defensive security operations and tooling first, supported by full-stack cloud architecture and automation scripting.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D98278] bg-[#FFF6F4] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#026C70] ${
                selectedCategory === 'all'
                  ? 'bg-[#039196] text-white font-semibold'
                  : 'text-[#333C4A] hover:text-[#141A24]'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#026C70] ${
                    active
                      ? 'bg-[#039196] text-white font-semibold'
                      : 'text-[#333C4A] hover:text-[#141A24]'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? ShieldAlert;
            const isPrimary = index === 0 && selectedCategory === 'all';

            return (
              <div
                key={category.id}
                className={`rounded-xl border bg-[#FFF6F4] p-6 sm:p-7 ${
                  isPrimary ? 'border-[#039196]' : 'border-[#D98278]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#EBD1CD] pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-5 w-5 shrink-0 text-[#039196]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg font-semibold text-[#141A24]">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#434D5B]">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#026C70] tabular-nums shrink-0">
                    {category.skills.length} skills
                  </span>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-[#1E2633]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-xs shrink-0 bg-[#039196]"
                      />
                      <span className="leading-snug">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
