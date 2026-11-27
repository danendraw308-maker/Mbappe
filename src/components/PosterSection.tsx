import { useState } from 'react';
import { Maximize2, ImageOff } from 'lucide-react';
import { CampaignCopy, POSTER_IMAGE_PATH } from '../content/campaignData';

interface PosterSectionProps {
  copy: CampaignCopy['posterSection'];
  onOpenPoster: () => void;
}

export function PosterSection({ copy, onOpenPoster }: PosterSectionProps) {
  const [posterError, setPosterError] = useState(false);

  return (
    <section id="poster" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Poster Image Preview */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={onOpenPoster}
              aria-label={copy.zoomButton}
              className="w-full block rounded-xl border border-slate-200 overflow-hidden bg-slate-100 group cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              {!posterError ? (
                <img
                  src={POSTER_IMAGE_PATH}
                  alt={copy.sectionTitle}
                  referrerPolicy="no-referrer"
                  onError={() => setPosterError(true)}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
              ) : (
                <div className="w-full min-h-[360px] flex flex-col items-center justify-center p-8 text-center text-slate-600">
                  <ImageOff className="w-8 h-8 mb-3 text-slate-400" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#112454]">Paslon 1 · Jesslyn & Matthew</p>
                </div>
              )}
            </button>
          </div>

          {/* Poster Breakdown & Reference */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8]">
              {copy.sectionKicker}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#112454] text-balance">
              {copy.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
              {copy.sectionSubtitle}
            </p>

            <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-semibold text-slate-500 mb-4">
                {copy.checklistTitle}
              </p>
              <dl className="divide-y divide-slate-200">
                {copy.checklistItems.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
                  >
                    <dt className="text-sm font-bold text-[#112454]">{item.label}</dt>
                    <dd className="sm:col-span-2 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenPoster}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#112454] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                <span>{copy.zoomButton}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
