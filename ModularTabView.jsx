import React, { useState } from 'react';
import { Plus, Trash2, Download, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ModularTabView({ tab }) {
  const { data, t, addTabNote, deleteTabNote, exportBackup } = useApp();
  const [text, setText] = useState('');
  const notes = data.tabNotes[tab.id] || [];

  return (
    <div className="space-y-4 pb-20">
      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-1.5">
          <h2 className="text-sm font-bold text-ink flex items-center gap-2">
            <Layers className="w-4 h-4 text-accent" />
            {tab.title}
          </h2>
          <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-softbg text-muted">
            {t('categoryLabel')} {tab.category}
          </span>
        </div>
        <p className="text-xs text-muted leading-5 mb-4">{tab.description}</p>

        {tab.id === 'support' && (
          <div className="mb-4 p-3 rounded-2xl bg-softbg flex items-center justify-between gap-2">
            <span className="text-xs text-ink font-medium">{t('backupBanner')}</span>
            <button
              onClick={exportBackup}
              className="px-3 py-1.5 rounded-xl bg-accent text-white text-xs flex items-center gap-1.5 shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              {t('downloadBackup')}
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTabNote(tab.id, text);
            setText('');
          }}
          className="flex gap-2 mb-4"
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`${t('modularPlaceholder')} ${tab.title}...`}
            className="flex-1 bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
          />
          <button type="submit" className="px-3.5 py-2 rounded-xl bg-accent text-white text-xs flex items-center gap-1">
            <Plus className="w-4 h-4" />
            {t('save')}
          </button>
        </form>

        {notes.length === 0 ? (
          <div className="border border-dashed border-borderc rounded-2xl p-5 text-center space-y-1">
            <p className="text-xs font-medium text-ink">{t('modularReadyTitle')}</p>
            <p className="text-[11px] text-muted">{t('modularReadyDesc')}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {notes.map((note) => (
              <div key={note.id} className="flex items-start justify-between gap-2 p-3 rounded-2xl bg-appbg/50 border border-borderc">
                <p className="text-xs text-ink leading-5">{note.text}</p>
                <button onClick={() => deleteTabNote(tab.id, note.id)} className="text-muted hover:text-rose-500 shrink-0">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
