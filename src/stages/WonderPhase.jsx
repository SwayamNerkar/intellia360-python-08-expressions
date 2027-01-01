import React, { useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { playMappedAudio, stopNarration } from '../utils/narration.js';

export function WonderPhase({ muted, onNext }) {
  useEffect(() => {
    playMappedAudio('wonder_1', muted);
    return () => stopNarration();
  }, [muted]);

  const gears = [
    { expr: '2 + 3 * 4', result: '14', type: 'int', color: 'border-cyan-400/60 text-cyan-300 bg-cyan-950/50' },
    { expr: '(2 + 3) * 4', result: '20', type: 'int', color: 'border-purple-400/60 text-purple-300 bg-purple-950/50' },
    { expr: '"Zap!" * 2', result: '"Zap!Zap!"', type: 'str', color: 'border-amber-400/60 text-amber-300 bg-amber-950/50' },
    { expr: '10 > 5', result: 'True', type: 'bool', color: 'border-emerald-400/60 text-emerald-300 bg-emerald-950/50' }
  ];

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto">
        <div className="phase-band phase-band--wonder" />

        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl sm:text-3xl">🔍</span>
          <span className="text-purple-300 font-display font-bold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder &amp; Curiosity
          </span>
        </div>

        <h2 className="text-main-heading text-purple-200 mb-3 max-w-2xl">
          Why Does <code className="font-mono text-amber-300">2 + 3 * 4</code> Equal 14, Not 20?
        </h2>

        {/* Feature Stat Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-4 sm:p-5 mb-4 flex flex-col items-center shadow-xl">
          <div className="text-number text-amber-300 text-3xl sm:text-5xl mb-2">
            1 Engine, 4 Powers!
          </div>
          <p className="text-body text-slate-200 max-w-xl mb-3">
            Inside <span className="text-amber-300 font-bold">Byte&apos;s Expression Engine</span>, Python crunches combinations of values and operators into one single result:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
            {gears.map(g => (
              <div key={g.expr} className={`rounded-xl border p-2.5 flex flex-col items-center ${g.color}`}>
                <span className="font-mono text-[11px] font-bold text-slate-300">{g.expr}</span>
                <span className="font-mono text-base sm:text-lg font-extrabold text-white my-0.5">→ {g.result}</span>
                <span className="font-mono text-[11px] font-black uppercase px-2 py-0.5 rounded-full bg-black/30">
                  {g.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-3 bg-[#14082c]/85 border border-purple-500/35 rounded-2xl sm:rounded-full px-5 py-2.5 mb-5 max-w-2xl">
          <div className="w-9 h-9 rounded-full bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-lg shrink-0">
            🤖
          </div>
          <p className="text-slate-200 text-xs sm:text-sm font-bold text-left sm:text-center">
            How does Byte&apos;s Engine know which operator goes first, how to multiply words, and how to turn comparisons into <code className="font-mono text-emerald-300">True</code> or <code className="font-mono text-rose-300">False</code>?
          </p>
        </div>

        <button onClick={onNext} className="btn-gold flex items-center gap-2">
          <span>Enter Byte&apos;s Story</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
