import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

export default function Footer() {
  return (
    <footer className="border-t border-[#D98278] bg-[#F2A49B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#141A24]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs font-medium text-[#2D3542]">
            Bengaluru, India · Cybersecurity &amp; Full-Stack Portfolio · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141A24] transition-colors hover:text-[#025C60] whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141A24] transition-colors hover:text-[#025C60] whitespace-nowrap shrink-0"
          >
            <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141A24] transition-colors hover:text-[#025C60] whitespace-nowrap shrink-0"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Email</span>
          </a>

          <button
            type="button"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#039196] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#02777B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141A24]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
