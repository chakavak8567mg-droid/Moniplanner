import React, { useState } from 'react';
import { Flame, Plus, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { addDays, getDateKey, formatDigits, formatDayNumber } from '../utils/jalali';

export default function HabitsTab() {
  const { data, lang, t, selectedDate, addHabit, toggleHabitDay } = useApp();
  const [title, setTitle] = useState('');

  const last7Days = Array.from({ length: 7 }, (_, idx) => {
    const d = addDays(selectedDate, -(6 - idx));
    return {
      key: getDateKey(d),
      dayNum: formatDayNumber(d, lang),
    };
  });

  return (
    <div className="space-y-4 pb-20">
      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
        <h2 className="text-sm font-bold text-ink flex items-center gap-2 mb-3">
          <Flame className="w-4 h-4 text-accent" />
          {t('habitsTitle')}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addHabit(title);
            setTitle('');
          }}
          className="flex gap-2 mb-4"
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t('habitPlaceholder')}
            className="flex-1 bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-medium flex items-center gap-1">
            <Plus className="w-4 h-4" />
            {t('save')}
          </button>
        </form>

        <div className="space-y-3">
          {data.habits.map((habit) => {
            const streak = last7Days.filter((d) => habit.days[d.key]).length;
            return (
              <div key={habit.id} className="p-3 rounded-2xl bg-appbg/50 border border-borderc space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-ink">{habit.title}</span>
                  <span className="text-[11px] text-muted">
                    {formatDigits(streak, lang)} {t('of7Days')}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {last7Days.map((day) => {
                    const checked = Boolean(habit.days[day.key]);
                    return (
                      <button
                        key={day.key}
                        onClick={() => toggleHabitDay(habit.id, day.key)}
                        className={`h-9 rounded-xl border flex flex-col items-center justify-center text-[10px] transition ${
                          checked
                            ? 'bg-accent text-white border-accent'
                            : 'bg-cardbg text-muted border-borderc hover:bg-softbg'
                        }`}
                      >
                        {checked ? <Check className="w-3.5 h-3.5" /> : day.dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
