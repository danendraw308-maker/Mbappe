import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CampaignCopy, ProkerCategory, ProkerItem } from '../content/campaignData';

interface ProkerSectionProps {
  copy: CampaignCopy['programs'];
}

export function ProkerSection({ copy }: ProkerSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProkerCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('stylexplora');

  const filteredItems =
    activeFilter === 'all'
      ? copy.items
      : copy.items.filter((item) => item.category === activeFilter);

  const handleToggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const getSpanClass = (index: number, item: ProkerItem) => {
    if (activeFilter !== 'all') {
      return 'md:col-span-3';
    }
    // Asymmetric Bento grid: 2-1 on row 1, 1-2 on row 2
    if (index === 0 || index === 3 || item.id === 'stylexplora' || item.id === 'trip-to-bernabeu') {
      return index === 0 ? 'md:col-span-2' : index === 3 ? 'md:col-span-2' : 'md:col-span-1';
    }
    return 'md:col-span-1';
  };

  return (
    <section id="proker" className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8]">
              {copy.sectionKicker}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#112454] text-balance">
              {copy.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {copy.sectionSubtitle}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label={copy.sectionKicker}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {copy.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-[#112454] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className={`${getSpanClass(index, item)} bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-slate-300`}
              >
                <div>
                  {/* Clean Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-mono font-bold text-[#1D4ED8] tabular-nums">
                      {item.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.categoryLabel}</span>
                    {item.highlightAward && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#92400E] font-semibold">
                          {item.highlightAward}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-tight text-[#112454]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-6 pt-5 border-t border-slate-200 space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 mb-2.5">
                          {item.highlightsLabel}
                        </p>
                        <ul className="space-y-2">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="text-sm text-slate-700 leading-relaxed flex items-start gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span>{item.formatLabel}</span>
                        <span className="font-semibold text-[#112454]">
                          {item.formatValue}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleToggleExpand(item.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#112454] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded"
                  >
                    <span>{isExpanded ? copy.closeDetails : copy.viewDetails}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
