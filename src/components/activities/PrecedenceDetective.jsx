import React, { useState } from 'react';
import { PRECEDENCE_CASES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function PrecedenceDetective({ onCheer, onEncourage, onHintToggle }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState({});
  const [showClue, setShowClue] = useState(false);

  const item = PRECEDENCE_CASES[idx];
  const solvedCount = Object.keys(solved).length;

  const pickOption = (optIdx) => {
    setSelected(optIdx);
    const opt = item.options[optIdx];
    if (opt.correct) {
      setSolved(prev => ({ ...prev, [item.id]: true }));
      onCheer?.('Case solved! Great PEMDAS detective work!');
    } else {
      onEncourage?.('Check the operator precedence order and try again!');
    }
  };

  const goTo = (nextIdx) => {
    setIdx(nextIdx);
    setSelected(null);
    setShowClue(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Case Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-amber-300">
            Case {idx + 1} of {PRECEDENCE_CASES.length}
          </span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{item.title}</h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-black text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full mr-1">
            {solvedCount}/{PRECEDENCE_CASES.length} Solved
          </span>
          {PRECEDENCE_CASES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => goTo(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === idx
                  ? 'bg-cyan-400 text-slate-950'
                  : solved[c.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              #{i + 1}{solved[c.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      <CodeBox lines={item.codeLines} title="precedence_case.py" compact />

      <p className="font-body font-extrabold text-white text-sm sm:text-base text-center">
        🕵️ {item.question}
      </p>

      {/* Options */}
      <div className="flex flex-col gap-2">
        {item.options.map((opt, i) => {
          const isPicked = selected === i;
          return (
            <button
              key={opt.label}
              onClick={() => pickOption(i)}
              className={`p-3.5 rounded-xl border-2 font-mono font-extrabold text-sm sm:text-base text-left cursor-pointer transition min-h-[48px] ${
                isPicked
                  ? opt.correct
                    ? 'bg-emerald-600/80 border-emerald-300 text-white shadow-[0_0_16px_rgba(52,211,153,0.5)]'
                    : 'bg-rose-700/80 border-rose-300 text-white'
                  : 'bg-[#1a0d3c] border-purple-400/40 text-slate-100 hover:border-cyan-300'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowClue(c => {
            const next = !c;
            onHintToggle?.(next);
            return next;
          })}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
        >
          🔎 {showClue ? 'Hide Clue' : 'Inspect Clue'}
        </button>

        {selected !== null && item.options[selected].correct && idx < PRECEDENCE_CASES.length - 1 && (
          <button onClick={() => goTo(idx + 1)} className="btn-gold text-xs sm:text-sm px-5 py-2">
            Next Case →
          </button>
        )}
      </div>

      {showClue && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {item.clue}
        </div>
      )}

      {selected !== null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            item.options[selected].correct
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {item.options[selected].correct ? '✅ ' : '❌ '}
          {item.explanation}
        </div>
      )}
    </div>
  );
}
