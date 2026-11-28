import React, { useState } from 'react';
import { UserCheck, ShieldCheck, Copy, Check, Plus, Trash2, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDigits } from '../utils/jalali';

const SCOPE_IDS = ['habits', 'mood', 'routines', 'business', 'goals', 'finance'];

export default function AdvisorTab() {
  const { data, lang, t, addAdvisor, removeAdvisor, addAdvisorSessionNote, getTodayProgress } = useApp();
  const roles = t('advRoles');
  const sessionTypes = t('advSessionTypes');
  const scopeLabelsMap = t('advScopes');

  const [name, setName] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [sessionIdx, setSessionIdx] = useState(2);
  const [selectedScopes, setSelectedScopes] = useState(['habits', 'mood', 'routines']);
  const [copiedId, setCopiedId] = useState(null);
  const [sessionText, setSessionText] = useState('');

  const toggleScope = (id) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyReport = (advisor) => {
    const scopeLabels = advisor.scopes.map((id) => scopeLabelsMap[id] || id);
    const summary = [
      `${advisor.role}: ${advisor.name}`,
      `${t('advAccessCode')} ${advisor.accessCode}`,
      `${t('advSessionType')} ${advisor.sessionType}`,
      `${scopeLabels.join(' | ')}`,
      `${t('bizProgress')}: ${formatDigits(getTodayProgress(), lang)}%`,
    ].join('\n');

    navigator.clipboard?.writeText(summary);
    setCopiedId(advisor.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4 pb-20">
      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-1.5">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <h2 className="text-sm font-bold text-ink">{t('advTitle')}</h2>
        </div>
        <p className="text-[11px] text-muted leading-5">{t('advIntro')}</p>
      </section>

      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-ink">{t('advAddTitle')}</h3>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            addAdvisor({
              name: name.trim(),
              role: roles[roleIdx] || roles[0],
              sessionType: sessionTypes[sessionIdx] || sessionTypes[0],
              scopes: selectedScopes,
            });
            setName('');
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-2 gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('advNamePlaceholder')}
              className="bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
            />
            <select
              value={roleIdx}
              onChange={(e) => setRoleIdx(Number(e.target.value))}
              className="bg-appbg/60 border border-borderc rounded-xl px-2.5 py-2 text-xs text-ink outline-none"
            >
              {roles.map((r, idx) => (
                <option key={idx} value={idx}>{r}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center flex-wrap gap-1.5 text-xs">
            <span className="text-muted text-[11px]">{t('advSessionType')}</span>
            {sessionTypes.map((type, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setSessionIdx(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] border transition ${
                  sessionIdx === idx
                    ? 'bg-accent text-white border-accent'
                    : 'bg-appbg/60 text-ink border-borderc'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div>
            <p className="text-[11px] text-muted mb-1.5">{t('advScopesLabel')}</p>
            <div className="flex flex-wrap gap-1.5">
              {SCOPE_IDS.map((secId) => {
                const active = selectedScopes.includes(secId);
                return (
                  <button
                    type="button"
                    key={secId}
                    onClick={() => toggleScope(secId)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] border transition ${
                      active
                        ? 'bg-accentSoft text-ink border-accent font-semibold'
                        : 'bg-appbg/50 text-muted border-borderc'
                    }`}
                  >
                    {scopeLabelsMap[secId]}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-2xl bg-accent text-white text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            {t('advCreateBtn')}
          </button>
        </form>
      </section>

      {data.advisors.length > 0 && (
        <section className="space-y-2.5">
          <h3 className="text-xs font-bold text-ink px-1">
            {t('advActiveList')} ({formatDigits(data.advisors.length, lang)})
          </h3>
          {data.advisors.map((adv) => (
            <div key={adv.id} className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm space-y-2.5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-accent" />
                    <span className="text-xs font-bold text-ink">{adv.name}</span>
                  </div>
                  <p className="text-[11px] text-muted mt-0.5">
                    {adv.role} • {adv.sessionType}
                  </p>
                </div>
                <button onClick={() => removeAdvisor(adv.id)} className="text-muted hover:text-rose-500 p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between bg-softbg rounded-2xl px-3 py-2 gap-2">
                <span className="text-[11px] text-ink">
                  {t('advAccessCode')} <strong className="tracking-wider">{adv.accessCode}</strong>
                </span>
                <button
                  onClick={() => handleCopyReport(adv)}
                  className="text-[11px] text-accent font-bold flex items-center gap-1 shrink-0"
                >
                  {copiedId === adv.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> {t('advCopied')}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> {t('advCopyReport')}
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-ink flex items-center gap-1.5">
          <FileText className="w-4 h-4 text-accent" />
          {t('advNotesTitle')}
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!sessionText.trim()) return;
            addAdvisorSessionNote(sessionText.trim());
            setSessionText('');
          }}
          className="flex gap-2"
        >
          <input
            value={sessionText}
            onChange={(e) => setSessionText(e.target.value)}
            placeholder={t('advNotesPlaceholder')}
            className="flex-1 bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
          />
          <button type="submit" className="px-3.5 py-2 rounded-xl bg-accent text-white text-xs">
            {t('save')}
          </button>
        </form>

        {data.advisorNotes.length > 0 && (
          <div className="space-y-2">
            {data.advisorNotes.map((n) => (
              <div key={n.id} className="p-2.5 rounded-2xl bg-appbg/50 border border-borderc text-xs text-ink leading-5">
                {n.text}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
