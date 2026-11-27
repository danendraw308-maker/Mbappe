import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { CampaignCopy } from '../content/campaignData';

interface AspirationSectionProps {
  copy: CampaignCopy['aspirations'];
}

interface AspirationEntry {
  id: string;
  name: string;
  studentClass: string;
  topic: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'paslon1_student_aspirations';

export function AspirationSection({ copy }: AspirationSectionProps) {
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [topic, setTopic] = useState(copy.topics[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [entries, setEntries] = useState<AspirationEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AspirationEntry[]) : [];
    } catch {
      return [];
    }
  });

  // Sync selected topic when switching languages
  useEffect(() => {
    setTopic((current) => (copy.topics.includes(current) ? current : copy.topics[0]));
  }, [copy.topics]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedClass = studentClass.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedClass || !trimmedMessage) {
      setError(copy.validationError);
      return;
    }

    const newEntry: AspirationEntry = {
      id: `${Date.now()}`,
      name: trimmedName,
      studentClass: trimmedClass,
      topic,
      message: trimmedMessage,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setName('');
    setStudentClass('');
    setMessage('');
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="aspirasi" className="bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8]">
              {copy.sectionKicker}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#112454] text-balance">
              {copy.sectionTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.sectionSubtitle}
            </p>

            {submitted ? (
              <div className="mt-8 p-6 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-bold text-[#112454]">
                      {copy.successTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {copy.successBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#112454] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                    >
                      {copy.resetButton}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {copy.nameLabel}
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="student-class"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {copy.classLabel}
                    </label>
                    <input
                      id="student-class"
                      type="text"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      placeholder={copy.classPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="aspiration-topic"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {copy.topicLabel}
                  </label>
                  <select
                    id="aspiration-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                  >
                    {copy.topics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="aspiration-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="aspiration-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-3 text-sm font-semibold text-white bg-[#112454] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {copy.submitButton}
                </button>
              </form>
            )}
          </div>

          {/* Submitted Voices Column */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h3 className="text-base font-bold text-[#112454]">
              {copy.recentTitle}
            </h3>

            {entries.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                {copy.emptyState}
              </p>
            ) : (
              <ul className="mt-5 divide-y divide-slate-200">
                {entries.slice(0, 5).map((entry) => (
                  <li key={entry.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#112454]">{entry.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.studentClass}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.topic}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                      {entry.message}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
