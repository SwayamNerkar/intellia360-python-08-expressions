import React, { useState } from 'react';
import { PARENTHESES_CHALLENGES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function ParenthesesChallenge({ onCheer, onEncourage, onHintToggle }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState({});
  const [showHint, setShowHint] = useState(false);

  const challenge = PARENTHESES_CHALLENGES[idx];
  const solvedCount = Object.keys(solved).length;

  const handlePick = (optIdx) => {
    setSelected(optIdx);
    const opt = challenge.options[optIdx];
    if (opt.isCorrect) {
      setSolved(prev => ({ ...prev, [challenge.id]: true }));
      onCheer?.(`Target ${challenge.target} reached!`);
    } else {
      onEncourage?.('Not quite! Check which part evaluates first inside parentheses.');
    }
  };

  const goTo = (nextIdx) => {
    setIdx(nextIdx);
    setSelected(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-cyan-300">
            Challenge {idx + 1} of {PARENTHESES_CHALLENGES.length}
          </span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{challenge.title}</h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-black text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-1 rounded-full mr-1">
            {solvedCount}/{PARENTHESES_CHALLENGES.length} Solved
          </span>
          {PARENTHESES_CHALLENGES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => goTo(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === idx
                  ? 'bg-amber-400 text-slate-950'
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

      {/* Before vs Target Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-[#120729] border border-purple-400/35 rounded-2xl p-3.5 flex flex-col items-center text-center">
          <span className="text-xs font-black text-slate-400 uppercase mb-1">Without Parentheses</span>
          <code className="font-mono font-extrabold text-lg text-rose-300">{challenge.baseExpr}</code>
          <span className="text-xs font-bold text-slate-300 mt-1">
            Evaluates to: <span className="font-mono text-white font-black">{challenge.noParenValue}</span>
          </span>
        </div>

        <div className="bg-[#120729] border-2 border-amber-400/50 rounded-2xl p-3.5 flex flex-col items-center text-center shadow-[0_0_20px_rgba(250,204,21,0.18)]">
          <span className="text-xs font-black text-amber-300 uppercase mb-1">Engine Target</span>
          <span className="font-display font-bold text-3xl text-amber-400">{challenge.target}</span>
          <span className="text-xs font-bold text-slate-300 mt-0.5">Pick the parentheses placement!</span>
        </div>
      </div>

      {/* Live Code Preview */}
      <CodeBox
        lines={[
          `# Make Byte's Engine output ${challenge.target}:`,
          selected !== null
            ? `result = ${challenge.options[selected].label}`
            : `result = ${challenge.baseExpr}   # Currently ${challenge.noParenValue}`,
          `print(result)`
        ]}
        output={selected !== null ? String(challenge.options[selected].value) : null}
        title="parentheses_lab.py"
        compact
      />

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {challenge.options.map((opt, i) => {
          const isPicked = selected === i;
          return (
            <button
              key={opt.label}
              onClick={() => handlePick(i)}
              className={`p-3.5 rounded-xl border-2 font-mono font-extrabold text-sm sm:text-base cursor-pointer transition min-h-[52px] ${
                isPicked
                  ? opt.isCorrect
                    ? 'bg-emerald-600/80 border-emerald-300 text-white shadow-[0_0_16px_rgba(52,211,153,0.5)]'
                    : 'bg-rose-700/80 border-rose-300 text-white'
                  : 'bg-[#1a0d3c] border-purple-400/40 text-slate-100 hover:border-cyan-300 hover:bg-[#231250]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Hint & Next */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowHint(h => {
            const next = !h;
            onHintToggle?.(next);
            return next;
          })}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
        >
          💡 {showHint ? 'Hide Hint' : 'Hint'}
        </button>

        {selected !== null && challenge.options[selected].isCorrect && idx < PARENTHESES_CHALLENGES.length - 1 && (
          <button onClick={() => goTo(idx + 1)} className="btn-gold text-xs sm:text-sm px-5 py-2">
            Next Challenge →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {challenge.hint}
        </div>
      )}

      {selected !== null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            challenge.options[selected].isCorrect
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {challenge.options[selected].isCorrect ? '✅ ' : '❌ '}
          {challenge.options[selected].explain}
        </div>
      )}
    </div>
  );
}
