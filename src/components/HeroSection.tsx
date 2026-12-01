import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { HERO_VISUAL_PATH, KEY_METRICS, PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="relative border-b border-[#D98278] bg-cyber-grid">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-[#039196]/35 bg-[#FFF6F4] px-3 py-1.5 text-xs font-semibold text-[#026C70]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#039196] shrink-0" aria-hidden="true" />
                <span>{PROFILE.badge}</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#141A24] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
                {PROFILE.name}
              </h1>

              <p className="mt-4 font-display text-base font-semibold tracking-wide text-[#025C60] sm:text-lg [text-wrap:balance]">
                {PROFILE.roleTitle}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#222936]">
                {PROFILE.bio}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#2D3542]">
                <MapPin className="h-4 w-4 text-[#026C70] shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 rounded-lg bg-[#039196] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#02777B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141A24] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Security Projects</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D98278] bg-[#FFF6F4] px-5 py-2.5 text-sm font-semibold text-[#141A24] transition-colors duration-150 hover:border-[#039196] hover:text-[#026C70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#026C70] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#039196] shrink-0" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </button>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D98278] bg-[#FFF6F4] text-[#141A24] transition-colors duration-150 hover:border-[#039196] hover:text-[#039196] focus-visible:outline-2 focus-visible:outline-[#026C70]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D98278] bg-[#FFF6F4] text-[#141A24] transition-colors duration-150 hover:border-[#039196] hover:text-[#039196] focus-visible:outline-2 focus-visible:outline-[#026C70]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send Email"
                  title={PROFILE.email}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D98278] bg-[#FFF6F4] text-[#141A24] transition-colors duration-150 hover:border-[#039196] hover:text-[#039196] focus-visible:outline-2 focus-visible:outline-[#026C70]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-xl border border-[#D98278] bg-[#FFF6F4]">
              <div className="relative flex-1 overflow-hidden bg-[#141A24]">
                {!imgError ? (
                  <img
                    src={HERO_VISUAL_PATH}
                    alt="Cybersecurity operations architecture illustrating SIEM telemetry and cloud defense pathways"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#141A24] via-[#1C2432] to-[#0E131B] p-8 text-center">
                    <ShieldCheck className="h-12 w-12 text-[#2DD4BF]" aria-hidden="true" />
                    <p className="mt-4 font-display text-base font-semibold text-white">
                      Defensive Security &amp; Cloud Systems
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Wazuh · Sysmon · MITRE ATT&amp;CK · Azure &amp; AWS
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-[#E29A91] bg-[#FFF6F4] px-5 py-3.5">
                <div className="flex items-center justify-between gap-4 text-xs">
                  <span className="font-semibold text-[#141A24]">
                    Security Operations &amp; Full-Stack Engineering
                  </span>
                  <span className="font-mono font-medium text-[#026C70] tabular-nums shrink-0">
                    Chanakya University
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#D98278] bg-[#D98278] sm:grid-cols-2 lg:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#FFF6F4] px-5 py-5">
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#039196] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-[#141A24]">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#434D5B]">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
