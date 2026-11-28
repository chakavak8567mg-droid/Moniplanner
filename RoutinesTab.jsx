import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDigits } from '../utils/jalali';

export default function RoutinesTab() {
  const { data, lang, t, toggleRoutineItem, addRoutineItem } = useApp();
  const [drafts, setDrafts] = useState({});

  return (
    <div className="space-y-4 pb-20">
      {data.routines.map((routine) => {
        const done = routine.items.filter((i) => i.done).length;
        return (
          <section key={routine.id} className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-ink">{routine.title}</h2>
              <span className="text-xs text-muted">
                {formatDigits(done, lang)} {t('of')} {formatDigits(routine.items.length, lang)}
              </span>
            </div>

            <div className="space-y-2">
              {routine.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleRoutineItem(routine.id, item.id)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-2xl bg-appbg/50 hover:bg-softbg transition text-start"
                >
                  <span
                    className={`w-5 h-5 rounded-lg flex items-center justify-center border shrink-0 transition ${
                      item.done ? 'bg-accent border-accent text-white' : 'border-borderc bg-cardbg'
                    }`}
                  >
                    {item.done && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className={`text-xs ${item.done ? 'line-through text-muted' : 'text-ink'}`}>
                    {item.text}
                  </span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                addRoutineItem(routine.id, drafts[routine.id] || '');
                setDrafts((prev) => ({ ...prev, [routine.id]: '' }));
              }}
              className="mt-3 flex gap-2"
            >
              <input
                value={drafts[routine.id] || ''}
                onChange={(e) => setDrafts((prev) => ({ ...prev, [routine.id]: e.target.value }))}
                placeholder={t('addStepPlaceholder')}
                className="flex-1 bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
              />
              <button type="submit" className="px-3 py-2 rounded-xl bg-accent text-white text-xs flex items-center gap-1">
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </section>
        );
      })}
    </div>
  );
}
