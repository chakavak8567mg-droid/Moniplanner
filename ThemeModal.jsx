import React from 'react';
import { X, Sparkles } from 'lucide-react';
import { THEMES, getThemeById } from '../config/themes';
import { THEME_LABELS } from '../config/i18n';
import { useApp } from '../context/AppContext';

export default function ThemeModal({ isOpen, onClose }) {
  const { data, setTheme, lang, t } = useApp();
  if (!isOpen) return null;

  const activeTheme = getThemeById(data.theme);
  const getLabel = (themeObj) => {
    const pair = THEME_LABELS[themeObj.id]?.[lang] || THEME_LABELS[themeObj.id]?.fa;
    return pair ? { name: pair[0], psychology: pair[1] } : themeObj;
  };

  const activeLabel = getLabel(activeTheme);
  const lightThemes = THEMES.filter((tItem) => tItem.group === 'light');
  const darkThemes = THEMES.filter((tItem) => tItem.group === 'dark');

  const renderCard = (tItem) => {
    const selected = data.theme === tItem.id;
    const lbl = getLabel(tItem);
    return (
      <button
        key={tItem.id}
        onClick={() => setTheme(tItem.id)}
        className={`relative flex items-center justify-between gap-1.5 px-2.5 py-2.5 rounded-2xl border text-start transition-all ${
          selected
            ? 'border-accent bg-accentSoft/60 ring-2 ring-accent/40 shadow-sm'
            : 'border-borderc bg-appbg/60 hover:bg-softbg'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold text-ink truncate">{lbl.name}</div>
          {tItem.popular && (
            <span className="inline-block text-[9px] text-accent font-semibold mt-0.5">
              {t('popular')}
            </span>
          )}
        </div>

        <div className="flex items-center rounded-md overflow-hidden border border-black/10 shrink-0 h-5 w-7">
          {tItem.swatches.map((color, idx) => (
            <span key={idx} className="flex-1 h-full" style={{ backgroundColor: color }} />
          ))}
        </div>
      </button>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-end sm:items-center justify-center p-3">
      <div className="bg-cardbg border border-borderc w-full max-w-md max-h-[86vh] rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-borderc">
          <div>
            <h2 className="text-base font-bold text-ink">{t('themeModalTitle')}</h2>
            <p className="text-[11px] text-muted mt-0.5">{t('themeModalSubtitle')}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-softbg text-ink hover:opacity-80">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mx-4 mt-3 px-3.5 py-2.5 rounded-2xl bg-softbg flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent shrink-0" />
          <div className="text-[11px] text-ink leading-5">
            <span className="font-bold">{activeLabel.name}: </span>
            <span className="text-muted">{activeLabel.psychology}</span>
          </div>
        </div>

        <div className="p-4 overflow-y-auto space-y-5">
          <div>
            <h3 className="text-xs font-bold text-muted mb-2.5 px-1">{t('lightThemes')}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {lightThemes.map(renderCard)}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-muted mb-2.5 px-1">{t('darkThemes')}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {darkThemes.map(renderCard)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
