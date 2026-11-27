import { useState } from 'react';
import { ArrowRight, Check, Maximize2, ImageOff } from 'lucide-react';
import { CampaignCopy, POSTER_IMAGE_PATH } from '../content/campaignData';

interface HeroSectionProps {
  copy: CampaignCopy['hero'];
  hasPledged: boolean;
  pledgeCount: number;
  onTogglePledge: () => void;
  onOpenPoster: () => void;
}

export function HeroSection({
  copy,
  hasPledged,
  pledgeCount,
  onTogglePledge,
  onOpenPoster,
}: HeroSectionProps) {
  const [posterError, setPosterError] = useState(false);

  return (
    <section id="profil" className="bg-poster-gingham border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Campaign Proposition & Candidate Pair */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#1D4ED8] tracking-normal">
                {copy.kicker}
              </p>

              <h1 className="mt-4 text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold tracking-tight leading-[1.1] text-[#112454] text-balance">
                {copy.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {copy.subtitle}
              </p>

              {/* Candidate Pair Details */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-500 mb-4">
                  {copy.candidatesHeading}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      {copy.caketosRole}
                    </p>
                    <p className="mt-1 text-base font-bold text-[#112454]">
                      {copy.caketosName}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      {copy.cawaketosRole}
                    </p>
                    <p className="mt-1 text-base font-bold text-[#112454]">
                      {copy.cawaketosName}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Controls */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
              <a
                href="#proker"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#112454] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onTogglePledge}
                aria-pressed={hasPledged}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  hasPledged
                    ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                    : 'bg-white border-slate-300 text-[#112454] hover:border-[#112454] hover:bg-slate-50'
                }`}
              >
                {hasPledged && <Check className="w-4 h-4" aria-hidden="true" />}
                <span>{hasPledged ? copy.pledgeDone : copy.ctaSecondary}</span>
              </button>

              <p className="text-xs text-slate-500 tabular-nums">
                <span className="font-semibold text-[#112454]">{pledgeCount}</span>{' '}
                {copy.pledgeUnit}
              </p>
            </div>
          </div>

          {/* Right Column: Official Campaign Poster inside Notepad-Inspired Window Frame */}
          <div className="lg:col-span-5 flex flex-col bg-white border border-slate-300 rounded-xl overflow-hidden">
            {/* Subtle Notepad titlebar honoring the poster aesthetic */}
            <div className="bg-[#112454] text-white px-4 py-2.5 flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium truncate">
                {copy.notepadTitle}
              </span>
              <button
                type="button"
                onClick={onOpenPoster}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.inspectPoster}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenPoster}
              aria-label={copy.inspectPoster}
              className="relative flex-1 bg-slate-100 group cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
            >
              {!posterError ? (
                <img
                  src={POSTER_IMAGE_PATH}
                  alt="Poster resmi Paslon 1 Jesslyn Aprilia. T & Nicholas Matthew"
                  referrerPolicy="no-referrer"
                  onError={() => setPosterError(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                />
              ) : (
                <div className="w-full min-h-[380px] h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-600">
                  <ImageOff className="w-8 h-8 mb-3 text-slate-400" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#112454]">Paslon 1 · Jesslyn & Matthew</p>
                  <p className="text-xs text-slate-500 mt-1">Poster Resmi Kampanye OSIS JH</p>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Full-width 4-Column Summary Strip below Hero Split */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {copy.pillars.map((pillar) => (
            <div
              key={pillar.value}
              className="bg-white border border-slate-200 rounded-xl px-5 py-4"
            >
              <p className="font-mono text-lg sm:text-xl font-bold text-[#112454] tabular-nums">
                {pillar.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                {pillar.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
