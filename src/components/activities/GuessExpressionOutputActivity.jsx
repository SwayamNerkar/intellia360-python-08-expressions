import React, { useState } from 'react';
import { GUESS_EXPRESSION_OUTPUTS } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function GuessExpressionOutputActivity({ onCheer, onEncourage, onHintToggle }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState({});
  const [showHint, setShowHint] = useState(false);

  const item = GUESS_EXPRESSION_OUTPUTS[idx];
  const solvedCount = Object.keys(solved).length;

  const pickOption = (optIdx) => {
    setSelected(optIdx);
    if (optIdx === item.correctIndex) {
      setSolved(prev => ({ ...prev, [item.id]: true }));
      onCheer?.('Exact output predicted!');
    } else {
      onEncourage?.('Trace each line carefully from top to bottom!');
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
            Snippet {idx + 1} of {GUESS_EXPRESSION_OUTPUTS.length}
          </span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{item.title}</h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-black text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full mr-1">
            {solvedCount}/{GUESS_EXPRESSION_OUTPUTS.length} Solved
          </span>
          {GUESS_EXPRESSION_OUTPUTS.map((g, i) => (
            <button
              key={g.id}
              onClick={() => goTo(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === idx
                  ? 'bg-cyan-400 text-slate-950'
                  : solved[g.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              #{i + 1}{solved[g.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      <CodeBox
        lines={item.codeLines}
        output={selected === item.correctIndex ? item.options[item.correctIndex] : null}
        title="trace_output.py"
        compact
      />

      <p className="font-body font-extrabold text-white text-sm sm:text-base text-center">
        🖥️ What will <code className="font-mono text-amber-300">print()</code> display?
      </p>

      <div className="grid grid-cols-2 gap-2.5">
        {item.options.map((opt, i) => {
          const isPicked = selected === i;
          const isRight = i === item.correctIndex;
          return (
            <button
              key={opt}
              onClick={() => pickOption(i)}
              className={`p-3.5 rounded-xl border-2 font-mono font-extrabold text-sm sm:text-base cursor-pointer transition min-h-[48px] ${
                isPicked
                  ? isRight
                    ? 'bg-emerald-600/80 border-emerald-300 text-white shadow-[0_0_16px_rgba(52,211,153,0.5)]'
                    : 'bg-rose-700/80 border-rose-300 text-white'
                  : 'bg-[#1a0d3c] border-purple-400/40 text-slate-100 hover:border-cyan-300'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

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

        {selected === item.correctIndex && idx < GUESS_EXPRESSION_OUTPUTS.length - 1 && (
          <button onClick={() => goTo(idx + 1)} className="btn-gold text-xs sm:text-sm px-5 py-2">
            Next Snippet →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {item.hint}
        </div>
      )}

      {selected !== null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            selected === item.correctIndex
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {selected === item.correctIndex ? '✅ ' : '❌ '}
          {item.explanation}
        </div>
      )}
    </div>
  );
}
