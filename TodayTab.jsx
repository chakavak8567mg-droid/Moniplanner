import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RefreshCw, Sparkles, BookOpen, CheckSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { addDays, formatFullDate, formatDigits } from '../utils/jalali';

export default function TodayTab() {
  const {
    data,
    lang,
    isRtl,
    t,
    selectedDate,
    setSelectedDate,
    dateKey,
    setActiveTab,
    getTodayProgress,
    setMoodField,
  } = useApp();

  const [factIndex, setFactIndex] = useState(0);
  const progress = getTodayProgress();
  const moodToday = data.moodByDate[dateKey] || {};
  const moodOptions = t('moodOptions');
  const weeklyFacts = t('weeklyFacts');
  const weeklyBars = [30, 50, 85, 20, 75, 90, progress];

  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (progress / 100) * circumference;

  return (
    <div className="space-y-3.5 pb-20">
      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-ink flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-accent" />
            {t('todayRoutines')}
          </h2>
        </div>

        <div className="divide-y divide-borderc">
          {data.routines.map((routine) => {
            const doneCount = routine.items.filter((i) => i.done).length;
            const total = routine.items.length;
            const allDone = total > 0 && doneCount === total;
            return (
              <div key={routine.id} className="py-2.5 flex items-center justify-between text-xs">
                <span className="font-medium text-ink">{routine.title}</span>
                <span className="flex items-center gap-1.5 text-muted">
                  {formatDigits(doneCount, lang)} {t('of')} {formatDigits(total, lang)}
                  {allDone && <CheckSquare className="w-4 h-4 text-emerald-600" />}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex justify-end">
          <button
            onClick={() => setActiveTab('routines')}
            className="px-4 py-1.5 rounded-full border border-borderc bg-appbg/60 text-xs font-medium text-ink hover:bg-softbg transition"
          >
            {t('openRoutines')}
          </button>
        </div>
      </section>

      <div className="flex items-center justify-between px-2 py-1">
        <button
          onClick={() => setSelectedDate(addDays(selectedDate, -1))}
          className="p-1.5 rounded-full hover:bg-cardbg text-ink"
        >
          {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
        <span className="text-sm font-bold text-ink">
          {formatFullDate(selectedDate, lang)}
        </span>
        <button
          onClick={() => setSelectedDate(addDays(selectedDate, 1))}
          className="p-1.5 rounded-full hover:bg-cardbg text-ink"
        >
          {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      <div className="bg-softbg rounded-2xl px-4 py-3 text-xs text-ink flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-accent shrink-0" />
        <span>{t('dailyQuote')}</span>
      </div>

      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute text-xs font-extrabold text-ink">
              {formatDigits(progress, lang)}%
            </span>
          </div>

          <div className="flex-1">
            <p className="text-[11px] text-muted mb-2 text-end">{t('progress7Days')}</p>
            <div className="flex items-end justify-between gap-1.5 h-14">
              {weeklyBars.map((val, idx) => (
                <div key={idx} className="flex-1 bg-softbg rounded-md overflow-hidden h-full flex items-end">
                  <div
                    className="w-full bg-accent rounded-md transition-all duration-500"
                    style={{ height: `${Math.max(val, 6)}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs font-bold text-ink px-1">{t('weeklyChallengeTitle')}</h3>
        <div className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-ink flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-accent" />
              {t('learnThisWeek')}
            </span>
            <button
              onClick={() => setFactIndex((i) => (i + 1) % weeklyFacts.length)}
              className="px-3 py-1 rounded-full border border-borderc text-[11px] text-ink hover:bg-softbg transition"
            >
              {t('other')}
            </button>
          </div>
          <p className="text-xs leading-6 text-ink/90">
            {weeklyFacts[factIndex % weeklyFacts.length]}
          </p>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs font-bold text-ink px-1">{t('moodTodayTitle')}</h3>
        <div className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm space-y-3">
          <div>
            <p className="text-xs text-muted mb-2">{t('sleepQuality')}</p>
            <div className="grid grid-cols-4 gap-2">
              {moodOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setMoodField('sleep', idx)}
                  className={`py-1.5 rounded-xl text-xs border transition ${
                    moodToday.sleep === idx
                      ? 'bg-accent text-white border-accent font-semibold'
                      : 'bg-appbg/60 border-borderc text-ink hover:bg-softbg'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-muted mb-2">{t('energyLevel')}</p>
            <div className="grid grid-cols-4 gap-2">
              {moodOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setMoodField('energy', idx)}
                  className={`py-1.5 rounded-xl text-xs border transition ${
                    moodToday.energy === idx
                      ? 'bg-accent text-white border-accent font-semibold'
                      : 'bg-appbg/60 border-borderc text-ink hover:bg-softbg'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
