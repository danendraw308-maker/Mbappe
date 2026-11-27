import { useEffect, useState } from 'react';
import { X, ImageOff } from 'lucide-react';
import { CampaignCopy, POSTER_IMAGE_PATH } from '../content/campaignData';

interface PosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  copy: CampaignCopy['modal'];
}

export function PosterModal({ isOpen, onClose, copy }: PosterModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.posterAlt}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full max-h-[90vh] bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
      >
        <div className="px-4 py-3 bg-[#112454] text-white flex items-center justify-between gap-4">
          <span className="text-xs font-mono truncate">
            Paslon 01 · Jesslyn Aprilia. T & Nicholas Matthew
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.close}</span>
          </button>
        </div>

        <div className="overflow-y-auto bg-slate-100 flex items-center justify-center p-2 sm:p-4">
          {!imageError ? (
            <img
              src={POSTER_IMAGE_PATH}
              alt={copy.posterAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-auto max-h-[78vh] object-contain rounded-lg"
            />
          ) : (
            <div className="py-20 px-8 text-center text-slate-600">
              <ImageOff className="w-8 h-8 mx-auto mb-3 text-slate-400" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#112454]">Paslon 1 · Jesslyn & Matthew</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
