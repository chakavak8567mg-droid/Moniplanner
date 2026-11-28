import React, { useState } from 'react';
import { Briefcase, Target, TrendingUp, Check, Plus, Lightbulb } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDigits } from '../utils/jalali';

export default function BusinessLaunchTab() {
  const { data, lang, t, updateBusinessField, toggleBusinessStep, addBusinessStep } = useApp();
  const biz = data.business;
  const phases = t('bizPhases');
  const [newStep, setNewStep] = useState('');
  const [newPhaseIdx, setNewPhaseIdx] = useState(0);

  const doneSteps = biz.steps.filter((s) => s.done).length;
  const progress = biz.steps.length ? Math.round((doneSteps / biz.steps.length) * 100) : 0;

  return (
    <div className="space-y-4 pb-20">
      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-ink flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-accent" />
            {t('bizTitle')}
          </h2>
          <span className="text-xs font-extrabold text-accent">
            {formatDigits(progress, lang)}% {t('bizProgress')}
          </span>
        </div>
        <div className="w-full h-2.5 bg-softbg rounded-full overflow-hidden mb-3">
          <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[11px] text-muted leading-5">{t('bizIntro')}</p>
      </section>

      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-ink flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4 text-accent" />
          {t('bizSec1')}
        </h3>

        <div className="space-y-2.5">
          <div>
            <label className="block text-[11px] text-muted mb-1">{t('bizNameLabel')}</label>
            <input
              value={biz.title}
              onChange={(e) => updateBusinessField('title', e.target.value)}
              placeholder={t('bizNamePlaceholder')}
              className="w-full bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="block text-[11px] text-muted mb-1">{t('bizAudienceLabel')}</label>
            <textarea
              rows={2}
              value={biz.targetAudience}
              onChange={(e) => updateBusinessField('targetAudience', e.target.value)}
              placeholder={t('bizAudiencePlaceholder')}
              className="w-full bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-muted mb-1">{t('bizValueLabel')}</label>
              <input
                value={biz.uniqueValue}
                onChange={(e) => updateBusinessField('uniqueValue', e.target.value)}
                placeholder={t('bizValuePlaceholder')}
                className="w-full bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="block text-[11px] text-muted mb-1">{t('bizRevenueLabel')}</label>
              <input
                value={biz.revenueModel}
                onChange={(e) => updateBusinessField('revenueModel', e.target.value)}
                placeholder={t('bizRevenuePlaceholder')}
                className="w-full bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-ink flex items-center gap-1.5">
            <Target className="w-4 h-4 text-accent" />
            {t('bizSec2')}
          </h3>
          <span className="text-[11px] text-muted">
            {formatDigits(doneSteps, lang)} {t('of')} {formatDigits(biz.steps.length, lang)}
          </span>
        </div>

        <div className="space-y-2">
          {biz.steps.map((step) => (
            <button
              key={step.id}
              onClick={() => toggleBusinessStep(step.id)}
              className="w-full flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-appbg/50 hover:bg-softbg transition text-start"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-5 h-5 rounded-lg flex items-center justify-center border shrink-0 ${
                    step.done ? 'bg-accent border-accent text-white' : 'border-borderc bg-cardbg'
                  }`}
                >
                  {step.done && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className={`text-xs ${step.done ? 'line-through text-muted' : 'text-ink'}`}>
                  {step.text}
                </span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-softbg text-muted shrink-0">
                {step.phase}
              </span>
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addBusinessStep(newStep, phases[newPhaseIdx] || phases[0]);
            setNewStep('');
          }}
          className="pt-2 flex gap-2"
        >
          <input
            value={newStep}
            onChange={(e) => setNewStep(e.target.value)}
            placeholder={t('bizStepPlaceholder')}
            className="flex-1 bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent"
          />
          <select
            value={newPhaseIdx}
            onChange={(e) => setNewPhaseIdx(Number(e.target.value))}
            className="bg-appbg/60 border border-borderc rounded-xl px-2 py-2 text-[11px] text-ink outline-none"
          >
            {phases.map((p, idx) => (
              <option key={idx} value={idx}>{p}</option>
            ))}
          </select>
          <button type="submit" className="px-3 py-2 rounded-xl bg-accent text-white text-xs">
            <Plus className="w-4 h-4" />
          </button>
        </form>
      </section>

      <section className="bg-cardbg border border-borderc rounded-3xl p-4 shadow-sm space-y-2.5">
        <h3 className="text-xs font-bold text-ink flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-accent" />
          {t('bizSec3')}
        </h3>
        <textarea
          rows={2}
          value={biz.weeklyBlocker}
          onChange={(e) => updateBusinessField('weeklyBlocker', e.target.value)}
          placeholder={t('bizBlockerPlaceholder')}
          className="w-full bg-appbg/60 border border-borderc rounded-xl px-3 py-2 text-xs text-ink outline-none focus:border-accent resize-none"
        />
      </section>
    </div>
  );
}
