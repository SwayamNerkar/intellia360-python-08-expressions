import React, { useState } from 'react';
import { FIX_EXPRESSION_BUGS } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function FixExpressionBugActivity({ onCheer, onEncourage, onHintToggle }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [customCode, setCustomCode] = useState('');
  const [customResult, setCustomResult] = useState(null);
  const [solved, setSolved] = useState({});
  const [showHint, setShowHint] = useState(false);

  const item = FIX_EXPRESSION_BUGS[idx];
  const solvedCount = Object.keys(solved).length;

  const chooseFix = (choiceIdx) => {
    setPicked(choiceIdx);
    setCustomResult(null);
    const ch = item.choices[choiceIdx];
    if (ch.correct) {
      setSolved(prev => ({ ...prev, [item.id]: true }));
      onCheer?.('Bug squashed! Clean Python expression!');
    } else {
      onEncourage?.('That still has an expression bug! Check the hint.');
    }
  };

  const testCustom = () => {
    const normalized = customCode.trim().replace(/\s+/g, ' ');
    const matched = item.validCustom.some(v => v.replace(/\s+/g, ' ') === normalized);
    if (matched) {
      setCustomResult({ ok: true, msg: '✅ Custom fix works! Byte’s Engine runs it cleanly!' });
      setSolved(prev => ({ ...prev, [item.id]: true }));
      onCheer?.('Awesome custom fix!');
    } else {
      setCustomResult({ ok: false, msg: `Not quite yet! Hint: ${item.hint}` });
      onEncourage?.('Check quotes, parentheses, or == and try again!');
    }
  };

  const goTo = (nextIdx) => {
    setIdx(nextIdx);
    setPicked(null);
    setCustomCode('');
    setCustomResult(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-rose-400/35">
        <div>
          <span className="text-xs font-black uppercase text-rose-300">
            Bug {idx + 1} of {FIX_EXPRESSION_BUGS.length}
          </span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{item.title}</h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-black text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full mr-1">
            {solvedCount}/{FIX_EXPRESSION_BUGS.length} Fixed
          </span>
          {FIX_EXPRESSION_BUGS.map((b, i) => (
            <button
              key={b.id}
              onClick={() => goTo(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === idx
                  ? 'bg-rose-400 text-slate-950'
                  : solved[b.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              #{i + 1}{solved[b.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Buggy Code */}
      <div className="bg-rose-950/35 border border-rose-400/40 rounded-2xl p-3 flex flex-col gap-2">
        <span className="text-xs font-black text-rose-300 uppercase">🐞 Broken Expression:</span>
        <CodeBox lines={[item.buggy]} title="buggy_engine.py" compact />
        <p className="text-xs sm:text-sm font-bold text-rose-200">{item.problem}</p>
      </div>

      {/* Multiple Choice Fixes */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-extrabold text-slate-300">Pick the clean fix:</span>
        {item.choices.map((ch, i) => {
          const isPicked = picked === i;
          return (
            <button
              key={ch.code}
              onClick={() => chooseFix(i)}
              className={`p-3 rounded-xl border-2 font-mono font-bold text-xs sm:text-sm text-left cursor-pointer transition min-h-[44px] ${
                isPicked
                  ? ch.correct
                    ? 'bg-emerald-600/80 border-emerald-300 text-white'
                    : 'bg-rose-700/80 border-rose-300 text-white'
                  : 'bg-[#1a0d3c] border-purple-400/40 text-slate-100 hover:border-cyan-300'
              }`}
            >
              {ch.code}
            </button>
          );
        })}
      </div>

      {/* Optional Custom Type-Your-Fix */}
      <div className="bg-[#110726] border border-purple-400/30 rounded-2xl p-3 flex flex-col gap-2">
        <span className="text-xs font-extrabold text-cyan-300">✍️ Or type your own fixed Python line:</span>
        <div className="flex gap-2">
          <input
            type="text"
            value={customCode}
            onChange={e => setCustomCode(e.target.value)}
            placeholder={item.validCustom[0]}
            className="flex-1 bg-[#090418] border border-purple-400/50 rounded-xl px-3 py-2 font-mono text-xs sm:text-sm text-white outline-none focus:border-cyan-300"
          />
          <button
            onClick={testCustom}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition shrink-0"
          >
            Test Fix
          </button>
        </div>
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

        {solved[item.id] && idx < FIX_EXPRESSION_BUGS.length - 1 && (
          <button onClick={() => goTo(idx + 1)} className="btn-gold text-xs sm:text-sm px-5 py-2">
            Next Bug →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {item.hint}
        </div>
      )}

      {picked !== null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            item.choices[picked].correct
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {item.choices[picked].explain}
        </div>
      )}

      {customResult && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            customResult.ok
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {customResult.msg}
        </div>
      )}
    </div>
  );
}
