import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatFullDate, formatDigits } from '../utils/jalali';

export default function ChecklistTab() {
  const {
    lang,
    t,
    selectedDate,
    getChecklist,
    addChecklistItem,
    toggleChecklistItem,
    deleteChecklistItem,
  } = useApp();
  const [text, setText] = useState('');
  const items = getChecklist();

  return (
    <div className="space-y-4 pb-20">
      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-ink">{t('dailyChecklist')}</h2>
          <span className="text-xs text-muted">{formatFullDate(selectedDate, lang)}</span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addChecklistItem(text);
            setText('');
          }}
          className="flex gap-2 mb-4"
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t('checklistPlaceholder')}
            className="flex-1 bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-medium flex items-center gap-1">
            <Plus className="w-4 h-4" />
            {t('add')}
          </button>
        </form>

        {items.length === 0 ? (
          <p className="text-center text-xs text-muted py-6">{t('noTasksToday')}</p>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-appbg/50">
                <button
                  onClick={() => toggleChecklistItem(item.id)}
                  className="flex items-center gap-2.5 flex-1 text-start"
                >
                  <span
                    className={`w-5 h-5 rounded-lg flex items-center justify-center border shrink-0 ${
                      item.done ? 'bg-accent border-accent text-white' : 'border-borderc bg-cardbg'
                    }`}
                  >
                    {item.done && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className={`text-xs ${item.done ? 'line-through text-muted' : 'text-ink'}`}>
                    {item.text}
                  </span>
                </button>
                <button
                  onClick={() => deleteChecklistItem(item.id)}
                  className="p-1.5 text-muted hover:text-rose-500 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <p className="text-[11px] text-muted mt-3">
            {t('completedCount')} {formatDigits(items.filter((i) => i.done).length, lang)} {t('of')}{' '}
            {formatDigits(items.length, lang)}
          </p>
        )}
      </section>
    </div>
  );
}
