import React, { createContext, useContext, useEffect, useState } from 'react';
import { getDateKey } from '../utils/jalali';
import { getThemeById } from '../config/themes';
import { LANGUAGES, TRANSLATIONS, TAB_TRANSLATIONS } from '../config/i18n';

const STORAGE_KEY = 'habit_planner_v1_data';

const DEFAULT_DATA = {
  lang: 'fa',
  theme: 'matcha-calm',
  routines: [
    {
      id: 'morning-skin',
      title: 'روتین صبحگاهی',
      items: [
        { id: 'r1', text: 'نوشیدن یک لیوان آب ولرم', done: true },
        { id: 'r2', text: 'شستشوی صورت و ضدآفتاب', done: true },
        { id: 'r3', text: '۱۰ دقیقه کشش یا پیاده‌روی', done: false },
        { id: 'r4', text: 'مرور ۳ کار اصلی امروز', done: true },
      ],
    },
    {
      id: 'night-skin',
      title: 'روتین شبانه',
      items: [
        { id: 'n1', text: 'پاکسازی و مراقبت پوست شب', done: false },
        { id: 'n2', text: 'ثبت پیشرفت روز در پلنر', done: false },
        { id: 'n3', text: '۱۵ دقیقه مطالعه قبل خواب', done: false },
      ],
    },
  ],
  checklistsByDate: {},
  habits: [
    { id: 'h1', title: 'نوشیدن ۸ لیوان آب', days: {} },
    { id: 'h2', title: '۲۰ دقیقه مطالعه روزانه', days: {} },
    { id: 'h3', title: '۳۰ دقیقه ورزش یا پیاده‌روی', days: {} },
  ],
  moodByDate: {},
  business: {
    title: '',
    targetAudience: '',
    uniqueValue: '',
    revenueModel: '',
    weeklyBlocker: '',
    steps: [
      { id: 'b1', text: 'انتخاب موضوع نهایی و بررسی تقاضای بازار', phase: 'ایده و آنالیز', done: false },
      { id: 'b2', text: 'تحلیل ۳ رقیب اصلی و پیدا کردن نقطه تمایز', phase: 'ایده و آنالیز', done: false },
      { id: 'b3', text: 'تعیین قیمت، حاشیه سود و مدل فروش', phase: 'اعتبارسنجی', done: false },
      { id: 'b4', text: 'ساخت نسخه اولیه (MVP) و گرفتن بازخورد از ۵ مشتری', phase: 'تولید و محصول', done: false },
      { id: 'b5', text: 'راه‌اندازی کانال فروش و اولین کمپین', phase: 'بازاریابی و فروش', done: false },
    ],
  },
  advisors: [],
  advisorNotes: [],
  tabNotes: {},
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_DATA,
          ...parsed,
          lang: parsed.lang || 'fa',
          business: { ...DEFAULT_DATA.business, ...(parsed.business || {}) },
          advisors: parsed.advisors || [],
          advisorNotes: parsed.advisorNotes || [],
        };
      }
    } catch {
      // ignore
    }
    return DEFAULT_DATA;
  });

  const [activeTab, setActiveTab] = useState('today');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const lang = data.lang || 'fa';
  const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const isRtl = langMeta.dir === 'rtl';

  const t = (key) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.fa;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.fa[key];
  };

  const getTabMeta = (tab) => {
    const localized = TAB_TRANSLATIONS[tab.id]?.[lang] || TAB_TRANSLATIONS[tab.id]?.fa;
    return localized ? { ...tab, ...localized } : tab;
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  // اعمال زبان و جهت صفحه (RTL برای فارسی/عربی، LTR برای انگلیسی/فرانسوی)
  useEffect(() => {
    document.documentElement.lang = langMeta.code;
    document.documentElement.dir = langMeta.dir;
    document.title = t('appName');
  }, [langMeta.code, langMeta.dir]);

  // اعمال داینامیک ۲۴ تم رنگی روی CSS Variables
  useEffect(() => {
    const themeObj = getThemeById(data.theme);
    const root = document.documentElement;
    Object.entries(themeObj.vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
    if (themeObj.group === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [data.theme]);

  const dateKey = getDateKey(selectedDate);

  const setLang = (code) => setData((prev) => ({ ...prev, lang: code }));
  const setTheme = (theme) => setData((prev) => ({ ...prev, theme }));

  const toggleDarkMode = () => {
    const current = getThemeById(data.theme);
    setTheme(current.group === 'dark' ? 'matcha-calm' : 'black-gold');
  };

  const toggleRoutineItem = (routineId, itemId) => {
    setData((prev) => ({
      ...prev,
      routines: prev.routines.map((r) =>
        r.id !== routineId
          ? r
          : {
              ...r,
              items: r.items.map((item) =>
                item.id === itemId ? { ...item, done: !item.done } : item
              ),
            }
      ),
    }));
  };

  const addRoutineItem = (routineId, text) => {
    if (!text.trim()) return;
    setData((prev) => ({
      ...prev,
      routines: prev.routines.map((r) =>
        r.id !== routineId
          ? r
          : {
              ...r,
              items: [...r.items, { id: `item-${Date.now()}`, text: text.trim(), done: false }],
            }
      ),
    }));
  };

  const getChecklist = (key = dateKey) => data.checklistsByDate[key] || [];

  const addChecklistItem = (text, key = dateKey) => {
    if (!text.trim()) return;
    setData((prev) => {
      const current = prev.checklistsByDate[key] || [];
      return {
        ...prev,
        checklistsByDate: {
          ...prev.checklistsByDate,
          [key]: [...current, { id: `chk-${Date.now()}`, text: text.trim(), done: false }],
        },
      };
    });
  };

  const toggleChecklistItem = (itemId, key = dateKey) => {
    setData((prev) => {
      const current = prev.checklistsByDate[key] || [];
      return {
        ...prev,
        checklistsByDate: {
          ...prev.checklistsByDate,
          [key]: current.map((i) => (i.id === itemId ? { ...i, done: !i.done } : i)),
        },
      };
    });
  };

  const deleteChecklistItem = (itemId, key = dateKey) => {
    setData((prev) => {
      const current = prev.checklistsByDate[key] || [];
      return {
        ...prev,
        checklistsByDate: {
          ...prev.checklistsByDate,
          [key]: current.filter((i) => i.id !== itemId),
        },
      };
    });
  };

  const addHabit = (title) => {
    if (!title.trim()) return;
    setData((prev) => ({
      ...prev,
      habits: [...prev.habits, { id: `h-${Date.now()}`, title: title.trim(), days: {} }],
    }));
  };

  const toggleHabitDay = (habitId, key) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id !== habitId ? h : { ...h, days: { ...h.days, [key]: !h.days[key] } }
      ),
    }));
  };

  const setMoodField = (field, value, key = dateKey) => {
    setData((prev) => ({
      ...prev,
      moodByDate: {
        ...prev.moodByDate,
        [key]: { ...(prev.moodByDate[key] || {}), [field]: value },
      },
    }));
  };

  const updateBusinessField = (field, value) => {
    setData((prev) => ({
      ...prev,
      business: { ...prev.business, [field]: value },
    }));
  };

  const toggleBusinessStep = (stepId) => {
    setData((prev) => ({
      ...prev,
      business: {
        ...prev.business,
        steps: prev.business.steps.map((s) =>
          s.id === stepId ? { ...s, done: !s.done } : s
        ),
      },
    }));
  };

  const addBusinessStep = (text, phase) => {
    if (!text.trim()) return;
    setData((prev) => ({
      ...prev,
      business: {
        ...prev.business,
        steps: [
          ...prev.business.steps,
          { id: `b-${Date.now()}`, text: text.trim(), phase, done: false },
        ],
      },
    }));
  };

  const addAdvisor = ({ name, role, sessionType, scopes }) => {
    const code = 'ADV-' + Math.random().toString(36).substring(2, 7).toUpperCase();
    setData((prev) => ({
      ...prev,
      advisors: [
        { id: `adv-${Date.now()}`, name, role, sessionType, scopes, accessCode: code },
        ...prev.advisors,
      ],
    }));
  };

  const removeAdvisor = (id) => {
    setData((prev) => ({
      ...prev,
      advisors: prev.advisors.filter((a) => a.id !== id),
    }));
  };

  const addAdvisorSessionNote = (text) => {
    setData((prev) => ({
      ...prev,
      advisorNotes: [{ id: `an-${Date.now()}`, text, date: dateKey }, ...prev.advisorNotes],
    }));
  };

  const addTabNote = (tabId, text) => {
    if (!text.trim()) return;
    setData((prev) => {
      const list = prev.tabNotes[tabId] || [];
      return {
        ...prev,
        tabNotes: {
          ...prev.tabNotes,
          [tabId]: [{ id: `n-${Date.now()}`, text: text.trim(), date: dateKey }, ...list],
        },
      };
    });
  };

  const deleteTabNote = (tabId, noteId) => {
    setData((prev) => ({
      ...prev,
      tabNotes: {
        ...prev.tabNotes,
        [tabId]: (prev.tabNotes[tabId] || []).filter((n) => n.id !== noteId),
      },
    }));
  };

  const getTodayProgress = () => {
    const routineItems = data.routines.flatMap((r) => r.items);
    const checklistItems = getChecklist(dateKey);
    const total = routineItems.length + checklistItems.length;
    if (total === 0) return 0;
    const completed =
      routineItems.filter((i) => i.done).length +
      checklistItems.filter((i) => i.done).length;
    return Math.round((completed / total) * 100);
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `planner-backup-${dateKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppContext.Provider
      value={{
        data,
        lang,
        langMeta,
        isRtl,
        t,
        getTabMeta,
        setLang,
        activeTab,
        setActiveTab,
        selectedDate,
        setSelectedDate,
        dateKey,
        toggleDarkMode,
        setTheme,
        toggleRoutineItem,
        addRoutineItem,
        getChecklist,
        addChecklistItem,
        toggleChecklistItem,
        deleteChecklistItem,
        addHabit,
        toggleHabitDay,
        setMoodField,
        updateBusinessField,
        toggleBusinessStep,
        addBusinessStep,
        addAdvisor,
        removeAdvisor,
        addAdvisorSessionNote,
        addTabNote,
        deleteTabNote,
        getTodayProgress,
        exportBackup,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
