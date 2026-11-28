import React, { useState } from 'react';
import { Moon, Sun, Palette, Globe, Sparkles, LayoutGrid } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatFullDate } from '../utils/jalali';
import { getThemeById } from '../config/themes';
import { LANGUAGES } from '../config/i18n';

export default function Header({ onOpenAllTabs, onOpenThemes }) {
  const { data, lang, langMeta, setLang, selectedDate, toggleDarkMode, t } = useApp();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const isDark = getThemeById(data.theme).group === 'dark';

  return (
    <header className="sticky top-0 z-30 bg-appbg/90 backdrop-blur-md px-4 pt-4 pb-2">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-lg font-extrabold tracking-tight text-ink flex items-center gap-1.5 truncate">
            {t('appName')}
            <Sparkles className="w-4 h-4 text-accent shrink-0" />
          </h1>
          <span className="block text-[11px] text-muted font-medium truncate">
            {formatFullDate(selectedDate, lang)}
          </span>
        </div>

        <div className="flex items-center gap-1.5 relative shrink-0">
          {/* دکمه تغییر زبان (فارسی، عربی، انگلیسی، فرانسه) */}
          <button
            onClick={() => setLangMenuOpen((o) => !o)}
            title={t('langTooltip')}
            className="px-2.5 py-1.5 rounded-full bg-cardbg border border-borderc text-ink hover:bg-softbg transition flex items-center gap-1 text-[11px] font-bold"
          >
            <Globe className="w-3.5 h-3.5 text-accent" />
            <span>{langMeta.short}</span>
          </button>

          <button
            onClick={onOpenAllTabs}
            title={t('allTabsTooltip')}
            className="p-2 rounded-full bg-cardbg border border-borderc text-ink hover:bg-softbg transition"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenThemes}
            title={t('themesTooltip')}
            className="p-2 rounded-full bg-cardbg border border-borderc text-ink hover:bg-softbg transition"
          >
            <Palette className="w-4 h-4" />
          </button>

          <button
            onClick={toggleDarkMode}
            title={t('darkToggleTooltip')}
            className="p-2 rounded-full bg-cardbg border border-borderc text-ink hover:bg-softbg transition"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {langMenuOpen && (
            <div className="absolute end-0 top-11 bg-cardbg border border-borderc rounded-2xl shadow-xl p-1.5 w-36 z-50">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLang(l.code);
                    setLangMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                    lang === l.code
                      ? 'bg-accent text-white font-bold'
                      : 'text-ink hover:bg-softbg'
                  }`}
                >
                  <span>{l.name}</span>
                  <span className="text-[10px] opacity-80">{l.short}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
