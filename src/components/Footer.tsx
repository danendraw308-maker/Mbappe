import { CampaignCopy, Language } from '../content/campaignData';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  navCopy: CampaignCopy['nav'];
  footerCopy: CampaignCopy['footer'];
}

export function Footer({
  language,
  onLanguageChange,
  navCopy,
  footerCopy,
}: FooterProps) {
  return (
    <footer className="bg-[#112454] text-white border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-lg font-extrabold tracking-tight text-white">
              {navCopy.brand}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {footerCopy.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
            <a href="#profil" className="hover:text-white transition-colors whitespace-nowrap">
              {navCopy.profile}
            </a>
            <a href="#visi-misi" className="hover:text-white transition-colors whitespace-nowrap">
              {navCopy.visionMission}
            </a>
            <a href="#proker" className="hover:text-white transition-colors whitespace-nowrap">
              {navCopy.programs}
            </a>
            <a href="#poster" className="hover:text-white transition-colors whitespace-nowrap">
              {navCopy.poster}
            </a>
            <a href="#aspirasi" className="hover:text-white transition-colors whitespace-nowrap">
              {navCopy.aspirations}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onLanguageChange('id')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                language === 'id'
                  ? 'bg-amber-400 text-[#112454]'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              Indonesia
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? 'bg-amber-400 text-[#112454]'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              English
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-300">
          <p>{footerCopy.copyright}</p>
          <p className="font-semibold text-amber-300">{footerCopy.voteCallout}</p>
        </div>
      </div>
    </footer>
  );
}
