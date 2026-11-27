/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CAMPAIGN_CONTENT, Language } from './content/campaignData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { ProkerSection } from './components/ProkerSection';
import { PosterSection } from './components/PosterSection';
import { AspirationSection } from './components/AspirationSection';
import { PosterModal } from './components/PosterModal';
import { Footer } from './components/Footer';

const LANG_STORAGE_KEY = 'paslon1_language';
const PLEDGE_STORAGE_KEY = 'paslon1_has_pledged';
const PLEDGE_COUNT_KEY = 'paslon1_pledge_count';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' || saved === 'id' ? saved : 'id';
    } catch {
      return 'id';
    }
  });

  const [hasPledged, setHasPledged] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PLEDGE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [pledgeCount, setPledgeCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(PLEDGE_COUNT_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [posterModalOpen, setPosterModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const handleTogglePledge = () => {
    setHasPledged((prev) => {
      const next = !prev;
      const nextCount = next ? pledgeCount + 1 : Math.max(0, pledgeCount - 1);
      setPledgeCount(nextCount);
      try {
        localStorage.setItem(PLEDGE_STORAGE_KEY, String(next));
        localStorage.setItem(PLEDGE_COUNT_KEY, String(nextCount));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const copy = CAMPAIGN_CONTENT[language];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        copy={copy.nav}
      />

      <main className="flex-1">
        <HeroSection
          copy={copy.hero}
          hasPledged={hasPledged}
          pledgeCount={pledgeCount}
          onTogglePledge={handleTogglePledge}
          onOpenPoster={() => setPosterModalOpen(true)}
        />

        <VisionMissionSection copy={copy.visionMission} />

        <ProkerSection copy={copy.programs} />

        <PosterSection
          copy={copy.posterSection}
          onOpenPoster={() => setPosterModalOpen(true)}
        />

        <AspirationSection copy={copy.aspirations} />
      </main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        navCopy={copy.nav}
        footerCopy={copy.footer}
      />

      <PosterModal
        isOpen={posterModalOpen}
        onClose={() => setPosterModalOpen(false)}
        copy={copy.modal}
      />
    </div>
  );
}
