import React, { useEffect, useState } from 'react';
import { Timer, Play, Pause, RotateCcw, X } from 'lucide-react';
import { formatDigits } from '../utils/jalali';
import { useApp } from '../context/AppContext';

export default function FloatingTimer() {
  const { lang, t } = useApp();
  const [open, setOpen] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="fixed bottom-5 end-5 z-40">
      {open && (
        <div className="mb-3 bg-cardbg border border-borderc rounded-3xl p-4 shadow-xl w-56">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-ink">{t('timerTitle')}</span>
            <button onClick={() => setOpen(false)} className="text-muted hover:text-ink">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="text-3xl font-extrabold text-center text-accent my-3 tracking-widest" dir="ltr">
            {formatDigits(`${mins}:${secs}`, lang)}
          </div>
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-accent text-white text-xs font-medium"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? t('pause') : t('start')}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSeconds(25 * 60);
              }}
              className="p-2 rounded-full bg-softbg text-ink"
              title={t('reset')}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="w-12 h-12 rounded-full bg-accent text-white shadow-lg flex items-center justify-center hover:scale-105 transition"
        title={t('timerTitle')}
      >
        <Timer className="w-5 h-5" />
      </button>
    </div>
  );
}
