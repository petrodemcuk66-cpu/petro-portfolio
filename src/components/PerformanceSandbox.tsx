import { useState } from "react";

export default function PerformanceSandbox() {
  const [threads, setThreads] = useState(4);
  const [batchSize, setBatchSize] = useState(1000);
  const [mode, setMode] = useState<'cpu' | 'ram'>('cpu');

  const getCppPath = () => {
    return `M 10,180 Q 250,${170 - threads * 1.5 - batchSize / 500} 490,${165 - threads * 2.5 - batchSize / 300}`;
  };

  const getPythonPath = () => {
    return `M 10,180 Q 250,${Math.max(10, 150 - threads * 5 - batchSize / 150 * 7.5)} 490,${Math.max(10, 120 - threads * 8 - batchSize / 80 * 7.5)}`;
  };

  return (
    <section id="performance-sandbox" className="py-20 lg:py-40 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-12">Аналіз продуктивності в реальному часі</h2>
        
        <div className="grid lg:grid-cols-12 gap-12 bg-[#0f172a] border border-[#1e293b] rounded-xl p-8">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400 font-mono">Паралельні потоки</span>
                <span className="text-white font-mono">{threads}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="16" 
                value={threads} 
                onChange={(e) => setThreads(Number(e.target.value))}
                className="w-full accent-[#10b981] h-2 bg-[#1e293b] rounded-lg appearance-none cursor-pointer"
                data-testid="slider-threads"
              />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400 font-mono">Обсяг батчу (елементів)</span>
                <span className="text-white font-mono">{batchSize}</span>
              </div>
              <input 
                type="range" 
                min="100" 
                max="5000" 
                step="100"
                value={batchSize} 
                onChange={(e) => setBatchSize(Number(e.target.value))}
                className="w-full accent-[#0ea5e9] h-2 bg-[#1e293b] rounded-lg appearance-none cursor-pointer"
                data-testid="slider-batchsize"
              />
            </div>

            <div>
              <div className="text-sm text-slate-400 font-mono mb-2">Метрика порівняння</div>
              <div className="flex border border-[#1e293b] rounded-md overflow-hidden">
                <button 
                  className={`flex-1 py-2 text-xs font-mono transition-colors ${mode === 'cpu' ? 'bg-[#1e293b] text-white' : 'bg-transparent text-slate-500 hover:text-slate-300'}`}
                  onClick={() => setMode('cpu')}
                  data-testid="btn-mode-cpu"
                >
                  Час виконання (CPU)
                </button>
                <button 
                  className={`flex-1 py-2 text-xs font-mono transition-colors border-l border-[#1e293b] ${mode === 'ram' ? 'bg-[#1e293b] text-white' : 'bg-transparent text-slate-500 hover:text-slate-300'}`}
                  onClick={() => setMode('ram')}
                  data-testid="btn-mode-ram"
                >
                  Витрати пам'яті (RAM)
                </button>
              </div>
            </div>

            <div className="bg-[#020617] p-4 rounded-md border border-[#1e293b]">
              <div className="text-xs text-slate-500 font-mono mb-1">Поточне спостереження:</div>
              <div className="text-sm text-slate-300 font-mono leading-relaxed">
                При {threads} потоках та батчі {batchSize} од., розрив продуктивності {mode === 'cpu' ? 'у часі обробки' : 'в алокаціях'} є суттєвим. C++ зберігає лінійну складність завдяки RAII.
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="lg:col-span-8 bg-[#020617] border border-[#1e293b] rounded-lg relative overflow-hidden flex flex-col">
            <div className="flex-1 w-full relative min-h-[300px]">
              <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full absolute inset-0">
                {/* Grid */}
                <line x1="10" y1="50" x2="490" y2="50" stroke="#1e293b" strokeWidth="1" strokeDasharray="4,4" />
                <line x1="10" y1="100" x2="490" y2="100" stroke="#1e293b" strokeWidth="1" strokeDasharray="4,4" />
                <line x1="10" y1="150" x2="490" y2="150" stroke="#1e293b" strokeWidth="1" strokeDasharray="4,4" />
                
                {/* Axes */}
                <line x1="10" y1="10" x2="10" y2="190" stroke="#334155" strokeWidth="2" />
                <line x1="10" y1="190" x2="490" y2="190" stroke="#334155" strokeWidth="2" />

                {/* Lines */}
                <path 
                  d={getCppPath()} 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="3" 
                  className="transition-all duration-300"
                />
                <path 
                  d={getPythonPath()} 
                  fill="none" 
                  stroke="#0ea5e9" 
                  strokeWidth="3" 
                  className="transition-all duration-300"
                />
              </svg>
            </div>
            
            <div className="px-6 py-4 border-t border-[#1e293b] flex justify-center gap-8 bg-[#0f172a]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#10b981]" />
                <span className="text-xs font-mono text-slate-300">C++ (Native)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#0ea5e9]" />
                <span className="text-xs font-mono text-slate-300">Python (Interpreter)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
