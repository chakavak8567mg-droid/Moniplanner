import React from 'react';
import { TABS } from '../config/tabs';
import { useApp } from '../context/AppContext';

export default function TabBar() {
  const { activeTab, setActiveTab, getTabMeta } = useApp();

  return (
    <nav className="max-w-md mx-auto px-4 pb-3">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {TABS.map((rawTab) => {
          const tab = getTabMeta(rawTab);
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                isActive
                  ? 'bg-accent text-white border-accent shadow-sm'
                  : 'bg-cardbg text-ink border-borderc hover:bg-softbg'
              }`}
            >
              {tab.title}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
