import { CampaignCopy } from '../content/campaignData';

interface VisionMissionSectionProps {
  copy: CampaignCopy['visionMission'];
}

export function VisionMissionSection({ copy }: VisionMissionSectionProps) {
  return (
    <section id="visi-misi" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8]">
            {copy.sectionKicker}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#112454] text-balance">
            {copy.sectionTitle}
          </h2>
        </div>

        {/* Visi Statement Block */}
        <div className="mt-8 bg-[#112454] text-white rounded-xl p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold text-amber-300 tracking-wide">
            {copy.visionLabel}
          </p>
          <blockquote className="mt-3 text-lg sm:text-xl lg:text-2xl font-semibold leading-relaxed text-white max-w-4xl">
            “{copy.visionText}”
          </blockquote>
        </div>

        {/* 4 Misi Grid */}
        <div className="mt-10">
          <p className="text-sm font-semibold text-slate-600 mb-5">
            {copy.missionLabel}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {copy.missions.map((mission) => (
              <article
                key={mission.number}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-bold text-[#1D4ED8] tabular-nums">
                      {mission.number}.
                    </span>
                    <h3 className="text-lg font-bold text-[#112454]">
                      {mission.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {mission.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
