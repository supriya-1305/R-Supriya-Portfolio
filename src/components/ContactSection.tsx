import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('SOC Analyst / Threat Analysis Opportunity');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg('Please enter a brief message (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${subject} — ${name}`
  )}&body=${encodeURIComponent(
    `From: ${name} (${email})\n\n${message}`
  )}`;

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('SOC Analyst / Threat Analysis Opportunity');
    setMessage('');
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#025C60]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141A24] sm:text-3xl [text-wrap:balance]">
            Connect for SOC, Threat Analysis &amp; Engineering Roles
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#29313F]">
            Open to SOC Analyst, Threat Detection, VAPT internships, and full-stack security engineering opportunities.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 rounded-xl border border-[#D98278] bg-[#FFF6F4] p-6 sm:p-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#141A24]">
                  Direct Contact Information
                </h3>
                <p className="mt-1.5 text-sm text-[#434D5B]">
                  Copy contact details directly or open LinkedIn to connect.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E29A91] bg-[#FBE7E4] p-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[#434D5B]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-semibold text-[#141A24] hover:text-[#026C70] transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D98278] bg-[#FFF6F4] px-3 py-1.5 text-xs font-semibold text-[#141A24] transition-colors hover:border-[#039196] hover:text-[#026C70] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#026C70]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#039196]" aria-hidden="true" />
                        <span className="text-[#026C70]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E29A91] bg-[#FBE7E4] p-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[#434D5B]">Phone</p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 block font-mono text-sm font-semibold text-[#141A24] tabular-nums hover:text-[#026C70] transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D98278] bg-[#FFF6F4] px-3 py-1.5 text-xs font-semibold text-[#141A24] transition-colors hover:border-[#039196] hover:text-[#026C70] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#026C70]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#039196]" aria-hidden="true" />
                        <span className="text-[#026C70]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-lg border border-[#E29A91] bg-[#FBE7E4] p-4 transition-colors hover:border-[#039196] group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Linkedin className="h-4 w-4 text-[#039196] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-[#434D5B]">LinkedIn</p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#141A24] group-hover:text-[#026C70] transition-colors">
                        {PROFILE.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#434D5B] group-hover:text-[#039196] shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4 border-t border-[#EBD1CD] pt-5 text-xs font-medium text-[#434D5B]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#039196] shrink-0" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#039196] shrink-0" aria-hidden="true" />
                IST (UTC+5:30)
              </span>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="border-t border-[#EBD1CD] pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            {submitted ? (
              <div className="flex h-full flex-col justify-center rounded-lg border border-[#039196]/40 bg-[#FBE7E4] p-6 sm:p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#039196] text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#141A24]">
                  Message Prepared for {PROFILE.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#29313F]">
                  Thank you, {name}. Your message regarding <span className="text-[#141A24] font-semibold">{subject}</span> is ready. Launch your email client below to dispatch it directly, or send another note.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#039196] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#02777B] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-[#D98278] bg-[#FFF6F4] px-4 py-2.5 text-xs font-semibold text-[#141A24] transition-colors hover:border-[#039196] hover:text-[#026C70] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#1E2633]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Engineering Lead"
                      className="mt-1.5 w-full rounded-lg border border-[#D98278] bg-white px-3.5 py-2.5 text-sm text-[#141A24] placeholder-[#6B7280] focus:border-[#039196] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#1E2633]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#D98278] bg-white px-3.5 py-2.5 text-sm text-[#141A24] placeholder-[#6B7280] focus:border-[#039196] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#1E2633]"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#D98278] bg-white px-3.5 py-2.5 text-sm text-[#141A24] focus:border-[#039196] focus:outline-none"
                  >
                    <option value="SOC Analyst / Threat Analysis Opportunity">
                      SOC Analyst / Threat Analysis Opportunity
                    </option>
                    <option value="VAPT / Security Internship">
                      VAPT / Security Internship
                    </option>
                    <option value="Full-Stack & Cloud Security Collaboration">
                      Full-Stack &amp; Cloud Security Collaboration
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#1E2633]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, interview availability, or project collaboration notes..."
                    className="mt-1.5 w-full rounded-lg border border-[#D98278] bg-white px-3.5 py-2.5 text-sm text-[#141A24] placeholder-[#6B7280] focus:border-[#039196] focus:outline-none resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-semibold text-[#9E241C]">
                    {errorMsg}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#434D5B]">
                    Direct email: {PROFILE.email}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#039196] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#02777B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141A24] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
