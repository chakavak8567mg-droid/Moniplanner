import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TABS } from './config/tabs';
import Header from './components/Header';
import TabBar from './components/TabBar';
import AllTabsModal from './components/AllTabsModal';
import ThemeModal from './components/ThemeModal';
import FloatingTimer from './components/FloatingTimer';
import TodayTab from './tabs/TodayTab';
import RoutinesTab from './tabs/RoutinesTab';
import ChecklistTab from './tabs/ChecklistTab';
import HabitsTab from './tabs/HabitsTab';
import BusinessLaunchTab from './tabs/BusinessLaunchTab';
import AdvisorTab from './tabs/AdvisorTab';
import ModularTabView from './tabs/ModularTabView';

function PlannerShell() {
  const { activeTab, getTabMeta } = useApp();
  const [allTabsOpen, setAllTabsOpen] = useState(false);
  const [themesOpen, setThemesOpen] = useState(false);

  const rawTab = TABS.find((t) => t.id === activeTab) || TABS[0];
  const currentTabMeta = getTabMeta(rawTab);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'today':
        return <TodayTab />;
      case 'business_launch':
        return <BusinessLaunchTab />;
      case 'advisor':
        return <AdvisorTab />;
      case 'routines':
        return <RoutinesTab />;
      case 'checklist':
        return <ChecklistTab />;
      case 'habits':
        return <HabitsTab />;
      default:
        return <ModularTabView tab={currentTabMeta} />;
    }
  };

  return (
    <div className="min-h-screen bg-appbg text-ink">
      <Header
        onOpenAllTabs={() => setAllTabsOpen(true)}
        onOpenThemes={() => setThemesOpen(true)}
      />
      <TabBar />

      <main className="max-w-md mx-auto px-4">
        {renderActiveTab()}
      </main>

      <FloatingTimer />
      <AllTabsModal isOpen={allTabsOpen} onClose={() => setAllTabsOpen(false)} />
      <ThemeModal isOpen={themesOpen} onClose={() => setThemesOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PlannerShell />
    </AppProvider>
  );
}
