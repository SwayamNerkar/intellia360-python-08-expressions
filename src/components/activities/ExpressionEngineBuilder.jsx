import React, { useState } from 'react';
import { CodeBox, TYPE_META } from '../CodeBox.jsx';

const OPS = ['+', '-', '*', '/', '//', '**', '%'];

function computeOp(left, op, right) {
  switch (op) {
    case '+': return left + right;
    case '-': return left - right;
    case '*': return left * right;
    case '/': return left / right;
    case '//': return Math.floor(left / right);
    case '**': return Math.pow(left, right);
    case '%': return left % right;
    default: return left + right;
  }
}

export function ExpressionEngineBuilder({ onCheer, onEncourage, onHintToggle }) {
  const [a, setA] = useState(2);
  const [op1, setOp1] = useState('+');
  const [b, setB] = useState(3);
  const [op2, setOp2] = useState('*');
  const [c, setC] = useState(4);
  const [parenMode, setParenMode] = useState('none'); // 'none' | 'left' | 'right'
  const [missionIdx, setMissionIdx] = useState(0);
  const [solvedMissions, setSolvedMissions] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  // Evaluate respecting Python precedence
  const evaluateExpression = () => {
    const highOps = ['**'];
    const midOps = ['*', '/', '//', '%'];
    const prec = (op) => (highOps.includes(op) ? 3 : midOps.includes(op) ? 2 : 1);

    let val;
    if (parenMode === 'left') {
      const first = computeOp(a, op1, b);
      val = computeOp(first, op2, c);
    } else if (parenMode === 'right') {
      const second = computeOp(b, op2, c);
      val = computeOp(a, op1, second);
    } else {
      if (prec(op2) > prec(op1)) {
        const second = computeOp(b, op2, c);
        val = computeOp(a, op1, second);
      } else if (prec(op1) === 3 && prec(op2) === 3) {
        // ** is right-associative in Python!
        const second = computeOp(b, op2, c);
        val = computeOp(a, op1, second);
      } else {
        const first = computeOp(a, op1, b);
        val = computeOp(first, op2, c);
      }
    }

    const isFloat = op1 === '/' || op2 === '/' || !Number.isInteger(val);
    const displayVal = isFloat
      ? (Number.isInteger(val) ? `${val}.0` : Number(val.toFixed(2)).toString())
      : String(val);

    return { val, isFloat, displayVal, type: isFloat ? 'float' : 'int' };
  };

  const result = evaluateExpression();

  const exprString =
    parenMode === 'left'
      ? `(${a} ${op1} ${b}) ${op2} ${c}`
      : parenMode === 'right'
        ? `${a} ${op1} (${b} ${op2} ${c})`
        : `${a} ${op1} ${b} ${op2} ${c}`;

  const missions = [
    {
      title: 'Mission 1: Override PEMDAS!',
      goal: 'Build an expression that evaluates to exactly 20 using (a + b) * c.',
      hint: 'Set a = 2, op1 = +, b = 3, op2 = *, c = 4, and turn on Left Parentheses (a op1 b).',
      check: () => result.val === 20 && parenMode === 'left',
      success: '⚙️ Awesome! Left parentheses forced addition before multiplication to hit 20!'
    },
    {
      title: 'Mission 2: Float Output!',
      goal: 'Use the / operator so Byte’s Engine outputs a float value!',
      hint: 'Pick / for either Operator 1 or Operator 2 and click Evaluate!',
      check: () => result.type === 'float',
      success: '🌊 Sweet! Single-slash / always produces a float in Python!'
    },
    {
      title: 'Mission 3: Power Surge (25+)!',
      goal: 'Use the ** exponent operator to reach a result of 25 or higher!',
      hint: 'Select ** for one of the operators and increase the numbers until result >= 25.',
      check: () => (op1 === '**' || op2 === '**') && result.val >= 25,
      success: '⚡ Boom! Exponents (**) supercharged Byte’s Engine!'
    }
  ];

  const mission = missions[missionIdx];
  const meta = TYPE_META[result.type];

  const handleEvaluate = () => {
    if (mission.check()) {
      setSolvedMissions(prev => ({ ...prev, [missionIdx]: true }));
      setFeedback({ ok: true, text: mission.success });
      onCheer?.('Mission passed! Byte’s Engine is glowing!');
    } else {
      setFeedback({
        ok: false,
        text: `Engine evaluated ${exprString} -> ${result.displayVal} (${result.type}). Adjust the gears to pass ${mission.title}!`
      });
      onEncourage?.('Engine ran! Adjust the operators or parentheses to complete the mission.');
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Mission Bar */}
      <div className="bg-[#14082c] border border-cyan-400/35 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-black text-amber-300 uppercase">{mission.title}</span>
          <p className="text-xs sm:text-sm font-extrabold text-slate-100">{mission.goal}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {missions.map((m, i) => (
            <button
              key={m.title}
              onClick={() => {
                setMissionIdx(i);
                setFeedback(null);
                setShowHint(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === missionIdx
                  ? 'bg-cyan-400 text-slate-950'
                  : solvedMissions[i]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              M{i + 1}{solvedMissions[i] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Expression Controls */}
      <div className="bg-[#120829] border border-purple-400/35 rounded-2xl p-3.5 flex flex-col gap-3">
        <div className="grid grid-cols-5 gap-2 items-center text-center">
          {/* Number A */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-slate-400">Num 1</span>
            <select
              value={a}
              onChange={e => setA(Number(e.target.value))}
              className="bg-[#090418] border border-cyan-400/50 rounded-xl py-2 px-2 text-white font-mono font-extrabold text-center cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          {/* Op 1 */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-slate-400">Op 1</span>
            <select
              value={op1}
              onChange={e => setOp1(e.target.value)}
              className="bg-[#090418] border border-amber-400/50 rounded-xl py-2 px-2 text-amber-300 font-mono font-extrabold text-center cursor-pointer"
            >
              {OPS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          {/* Number B */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-slate-400">Num 2</span>
            <select
              value={b}
              onChange={e => setB(Number(e.target.value))}
              className="bg-[#090418] border border-cyan-400/50 rounded-xl py-2 px-2 text-white font-mono font-extrabold text-center cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          {/* Op 2 */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-slate-400">Op 2</span>
            <select
              value={op2}
              onChange={e => setOp2(e.target.value)}
              className="bg-[#090418] border border-amber-400/50 rounded-xl py-2 px-2 text-amber-300 font-mono font-extrabold text-center cursor-pointer"
            >
              {OPS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          {/* Number C */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-slate-400">Num 3</span>
            <select
              value={c}
              onChange={e => setC(Number(e.target.value))}
              className="bg-[#090418] border border-cyan-400/50 rounded-xl py-2 px-2 text-white font-mono font-extrabold text-center cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        {/* Parentheses Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-extrabold text-slate-300">Parentheses:</span>
          {[
            { id: 'none', label: 'None' },
            { id: 'left', label: `( ${a} ${op1} ${b} ) ${op2} ${c}` },
            { id: 'right', label: `${a} ${op1} ( ${b} ${op2} ${c} )` }
          ].map(pm => (
            <button
              key={pm.id}
              onClick={() => setParenMode(pm.id)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer transition ${
                parenMode === pm.id
                  ? 'bg-purple-500/40 border-purple-300 text-white shadow-md'
                  : 'bg-[#090418] border-white/15 text-slate-300 hover:border-purple-400/50'
              }`}
            >
              {pm.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Code & Result Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        <div className="lg:col-span-7">
          <CodeBox
            lines={[
              `expr = ${exprString}`,
              `print(expr)`
            ]}
            output={result.displayVal}
            title="engine_builder.py"
            compact
          />
        </div>

        <div className={`lg:col-span-5 bg-[#12082d] border-2 rounded-2xl p-3.5 flex flex-col items-center justify-center text-center ${meta.badgeClass}`}>
          <span className="text-xs font-black uppercase tracking-wider text-slate-300">Live Engine Output</span>
          <span className="font-mono font-extrabold text-3xl text-white my-1">{result.displayVal}</span>
          <span className={`text-xs font-mono font-bold px-3 py-0.5 rounded-full border ${meta.badgeClass}`}>
            {meta.icon} {meta.label}
          </span>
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

        <button onClick={handleEvaluate} className="btn-gold text-xs sm:text-sm px-6 py-2.5">
          ⚡ Check Mission!
        </button>
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {mission.hint}
        </div>
      )}

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            feedback.ok
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-sky-950/90 border-sky-400/60 text-sky-200'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
