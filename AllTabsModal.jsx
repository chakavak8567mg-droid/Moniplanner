import React from 'react';
import { X, CheckCircle2, Clock } from 'lucide-react';
import { TABS } from '../config/tabs';
import { useApp } from '../context/AppContext';
import { formatDigits } from '../utils/jalali';

export default function AllTabsModal({ isOpen, onClose }) {
  const { activeTab, setActiveTab, getTabMeta, lang, t } = useApp();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-3">
      <div className="bg-cardbg border border-borderc w-full max-w-md max-h-[82vh] rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-borderc">
          <div>
            <h2 className="text-base font-bold text-ink">
              {t('allTabsTitle')} ({formatDigits(TABS.length, lang)} {t('tabsCount')})
            </h2>
            <p className="text-[11px] text-muted mt-0.5">{t('allTabsSubtitle')}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-softbg text-ink hover:opacity-80"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto grid grid-cols-2 gap-2.5">
          {TABS.map((rawTab) => {
            const tab = getTabMeta(rawTab);
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  onClose();
                }}
                className={`text-start p-3 rounded-2xl border transition flex flex-col justify-between gap-1.5 ${
                  isActive
                    ? 'bg-accent text-white border-accent'
                    : 'bg-appbg/60 border-borderc text-ink hover:bg-softbg'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold truncate">{tab.title}</span>
                  {tab.ready ? (
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                  ) : (
                    <Clock className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white/80' : 'text-muted'}`} />
                  )}
                </div>
                <span className={`text-[10px] ${isActive ? 'text-white/80' : 'text-muted'}`}>
                  {tab.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
