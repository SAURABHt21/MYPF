import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';

export function CalculatorPreview() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [resetNext, setResetNext] = useState(false);

  const inputDigit = (digit: string) => {
    if (resetNext) {
      setDisplay(digit === '.' ? '0.' : digit);
      setResetNext(false);
      return;
    }
    if (digit === '.' && display.includes('.')) return;
    setDisplay(display === '0' && digit !== '.' ? digit : `${display}${digit}`);
  };

  const applyOp = (a: number, b: number, operator: string) => {
    switch (operator) {
      case '+':
        return a + b;
      case '−':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  };

  const handleOperator = (nextOp: string) => {
    const val = parseFloat(display);
    if (prev !== null && op && !resetNext) {
      const res = applyOp(prev, val, op);
      const formatted = Number.isNaN(res) ? 'Error' : String(Number(res.toFixed(6)));
      setDisplay(formatted);
      setPrev(Number.isNaN(res) ? null : res);
    } else {
      setPrev(val);
    }
    setOp(nextOp);
    setResetNext(true);
  };

  const handleEquals = () => {
    if (prev === null || !op) return;
    const val = parseFloat(display);
    const res = applyOp(prev, val, op);
    setDisplay(Number.isNaN(res) ? 'Error' : String(Number(res.toFixed(6))));
    setPrev(null);
    setOp(null);
    setResetNext(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setPrev(null);
    setOp(null);
    setResetNext(false);
  };

  const buttons = [
    '7', '8', '9', '÷',
    '4', '5', '6', '×',
    '1', '2', '3', '−',
    '0', '.', '=', '+',
  ];

  return (
    <div className="w-full h-full bg-[#090D16] p-5 flex flex-col justify-between text-slate-100 select-none">
      <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
        <span>Interactive Preview</span>
        <button
          type="button"
          onClick={handleClear}
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Clear
        </button>
      </div>
      <div className="rounded-lg bg-[#111827] border border-slate-800 px-3.5 py-2.5 text-right font-mono text-xl font-medium tabular-nums truncate mb-3">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {buttons.map((b) => {
          const isOperator = ['÷', '×', '−', '+'].includes(b);
          const isEquals = b === '=';
          return (
            <button
              key={b}
              type="button"
              onClick={() => {
                if (isEquals) handleEquals();
                else if (isOperator) handleOperator(b);
                else inputDigit(b);
              }}
              className={`py-2 rounded-md text-xs font-medium transition-colors ${
                isEquals
                  ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                  : isOperator
                    ? 'bg-slate-800 hover:bg-slate-700 text-blue-300'
                    : 'bg-[#121926] hover:bg-slate-800 text-slate-200'
              }`}
            >
              {b}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TodoPreview() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review REST API contract', done: true },
    { id: 2, text: 'Finalize MySQL schema', done: false },
    { id: 3, text: 'Test mobile responsiveness', done: false },
  ]);
  const [draft, setDraft] = useState('');

  const addTask = () => {
    const clean = draft.trim();
    if (!clean || tasks.length >= 6) return;
    setTasks((prev) => [...prev, { id: Date.now(), text: clean.slice(0, 40), done: false }]);
    setDraft('');
  };

  return (
    <div className="w-full h-full bg-[#090D16] p-5 flex flex-col text-slate-100">
      <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
        <span>Interactive Preview</span>
        <span className="tabular-nums">
          {tasks.filter((t) => t.done).length}/{tasks.length} done
        </span>
      </div>
      <div className="flex gap-1.5 mb-3">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a task..."
          className="flex-1 min-w-0 bg-[#111827] border border-slate-800 rounded-md px-2.5 py-1.5 text-xs text-slate-100 placeholder:text-slate-500"
        />
        <button
          type="button"
          onClick={addTask}
          aria-label="Add sample task"
          className="px-2.5 py-1.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
      <ul className="space-y-1.5 flex-1 overflow-y-auto">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between gap-2 rounded-md bg-[#111827] border border-slate-800/80 px-2.5 py-2 text-xs"
          >
            <button
              type="button"
              onClick={() =>
                setTasks((prev) =>
                  prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                )
              }
              className="flex items-center gap-2 min-w-0 text-left flex-1"
            >
              <span
                className={`w-4 h-4 rounded shrink-0 flex items-center justify-center border ${
                  task.done
                    ? 'bg-[#2563EB] border-[#2563EB] text-white'
                    : 'border-slate-600'
                }`}
              >
                {task.done && <Check className="w-2.5 h-2.5" />}
              </span>
              <span className={`truncate ${task.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                {task.text}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
              aria-label="Remove task"
              className="text-slate-500 hover:text-rose-400 shrink-0"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TemperaturePreview() {
  const [celsius, setCelsius] = useState('25');
  const num = parseFloat(celsius);
  const valid = !Number.isNaN(num);
  const fahrenheit = valid ? ((num * 9) / 5 + 32).toFixed(1) : '—';
  const kelvin = valid ? (num + 273.15).toFixed(2) : '—';

  return (
    <div className="w-full h-full bg-[#090D16] p-5 flex flex-col justify-between text-slate-100">
      <div className="text-xs text-slate-400">Interactive Preview</div>
      <div className="space-y-2">
        <label htmlFor="preview-celsius" className="block text-xs text-slate-400">
          Celsius (°C)
        </label>
        <input
          id="preview-celsius"
          type="number"
          value={celsius}
          onChange={(e) => setCelsius(e.target.value)}
          className="w-full bg-[#111827] border border-slate-800 rounded-md px-3 py-2 text-sm font-mono tabular-nums text-white"
        />
      </div>
      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/80">
        <div className="rounded-md bg-[#111827] p-2.5 border border-slate-800">
          <p className="text-[11px] text-slate-400 mb-0.5">Fahrenheit</p>
          <p className="font-mono text-sm font-medium text-blue-300 tabular-nums">
            {fahrenheit}°F
          </p>
        </div>
        <div className="rounded-md bg-[#111827] p-2.5 border border-slate-800">
          <p className="text-[11px] text-slate-400 mb-0.5">Kelvin</p>
          <p className="font-mono text-sm font-medium text-indigo-300 tabular-nums">
            {kelvin} K
          </p>
        </div>
      </div>
    </div>
  );
}
