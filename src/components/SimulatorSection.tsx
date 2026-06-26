import { useState, useRef, useEffect } from "react";
import { Terminal } from "lucide-react";

type SimType = 'parser' | 'cpp' | 'ssr' | null;

export default function SimulatorSection() {
  const [activeSim, setActiveSim] = useState<SimType>(null);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [percent, setPercent] = useState(0);

  const logsSource = {
    parser: [
      "[STAGE 1] Ініціалізація браузерної сесії Chromium...",
      "[STAGE 2] Обхід системи детекції (Stealth Mode) -> OK",
      "[STAGE 3] Отримання API-токенів та cookies...",
      "[STAGE 4] Завантаження динамічного каталогу продукції...",
      "[SUCCESS] Оброблено 152 елементи. Дані збережені в output.json (Час: 0.42s)"
    ],
    cpp: [
      "[SYSTEM] Виділення блоку безперервної пам'яті у стеку...",
      "[SYSTEM] Запуск валідації ігрового дерева (Backtracking)...",
      "[SYSTEM] Генерація та оцінка 100,000 можливих позицій...",
      "[SUCCESS] Рішення розраховано за 1.2ms (Витоки пам'яті: 0)"
    ],
    ssr: [
      "[WEB] Ініціалізація серверного запиту Next.js Router...",
      "[WEB] Виклик методу getServerSideProps()...",
      "[WEB] Рендеринг React Server Components (RSC) в HTML...",
      "[SUCCESS] TTFB: 18ms | Пакет успішно доставлений та відрендерений"
    ]
  };

  const runSimulation = (type: SimType) => {
    if (isRunning || !type) return;
    
    setActiveSim(type);
    setIsRunning(true);
    setPercent(0);
    setTerminalLogs([]);

    const totalDuration = 2000;
    const ticks = 10;
    const tickDuration = totalDuration / ticks;
    
    let currentTick = 0;
    const intervalId = setInterval(() => {
      currentTick++;
      setPercent(currentTick * 10);
      
      if (currentTick >= ticks) {
        clearInterval(intervalId);
        setIsRunning(false);
      }
    }, tickDuration);

    const logs = logsSource[type];
    logs.forEach((log, idx) => {
      setTimeout(() => {
        setTerminalLogs(prev => [...prev, log]);
      }, (idx + 1) * (totalDuration / logs.length));
    });
  };

  const endRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  return (
    <section id="sandbox-dashboard" className="py-20 lg:py-40 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-12">Консоль симуляції та бенчмарки</h2>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel */}
          <div className="space-y-6">
            <div className="flex gap-4">
              <button 
                className="flex-1 bg-[#0f172a] border border-[#1e293b] hover:border-[#0ea5e9] text-sm font-mono text-slate-300 py-3 rounded-lg transition-colors disabled:opacity-50"
                onClick={() => runSimulation('parser')}
                disabled={isRunning}
                data-testid="btn-sim-parser"
              >
                Parser Run
              </button>
              <button 
                className="flex-1 bg-[#0f172a] border border-[#1e293b] hover:border-[#10b981] text-sm font-mono text-slate-300 py-3 rounded-lg transition-colors disabled:opacity-50"
                onClick={() => runSimulation('cpp')}
                disabled={isRunning}
                data-testid="btn-sim-cpp"
              >
                C++ Core Run
              </button>
              <button 
                className="flex-1 bg-[#0f172a] border border-[#1e293b] hover:border-[#8b5cf6] text-sm font-mono text-slate-300 py-3 rounded-lg transition-colors disabled:opacity-50"
                onClick={() => runSimulation('ssr')}
                disabled={isRunning}
                data-testid="btn-sim-ssr"
              >
                Next.js SSR
              </button>
            </div>

            <div className="bg-[#020617] border border-[#1e293b] rounded-xl overflow-hidden h-[300px] flex flex-col">
              <div className="px-4 py-2 border-b border-[#1e293b] flex items-center justify-between bg-[#0f172a]">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-xs font-mono text-slate-500 flex items-center gap-2">
                  <Terminal size={12} />
                  output.log
                </div>
              </div>
              <div className="p-4 flex-1 overflow-y-auto font-mono text-sm">
                <div className="text-slate-500 mb-2">Натисніть кнопку вище для запуску симуляції...</div>
                {terminalLogs.map((log, i) => {
                  const isSuccess = log.includes("[SUCCESS]");
                  return (
                    <div key={i} className={`mb-1 ${isSuccess ? 'text-[#10b981]' : 'text-slate-300'}`}>
                      {log}
                    </div>
                  );
                })}
                {isRunning && (
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex-1 h-1 bg-[#1e293b] rounded-full overflow-hidden">
                      <div className="h-full bg-[#10b981] transition-all duration-200" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="text-xs text-slate-500">{percent}%</span>
                  </div>
                )}
                <div ref={endRef} />
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-8">
            <h3 className="text-lg font-bold text-white mb-8 border-b border-[#1e293b] pb-4">Performance benchmarks</h3>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between text-sm font-mono mb-2">
                  <span className="text-white">C++ 17 Core</span>
                  <span className="text-[#10b981]">1.2ms (98% faster)</span>
                </div>
                <div className="h-2 bg-[#020617] rounded-full overflow-hidden border border-[#1e293b]">
                  <div className="h-full bg-[#10b981] w-[5%]" />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm font-mono mb-2">
                  <span className="text-white">Node.js V8</span>
                  <span className="text-[#8b5cf6]">24.0ms</span>
                </div>
                <div className="h-2 bg-[#020617] rounded-full overflow-hidden border border-[#1e293b]">
                  <div className="h-full bg-[#8b5cf6] w-[55%]" />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm font-mono mb-2">
                  <span className="text-white">Python interpreter</span>
                  <span className="text-[#0ea5e9]">45.0ms</span>
                </div>
                <div className="h-2 bg-[#020617] rounded-full overflow-hidden border border-[#1e293b]">
                  <div className="h-full bg-[#0ea5e9] w-[95%]" />
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-4 bg-[#10b981]/10 border border-[#10b981]/20 rounded-lg">
              <p className="text-sm text-[#10b981] leading-relaxed">
                Результати демонструють, що для критично важливих обчислень C++ залишається поза конкуренцією, тоді як Python і Node.js відмінно підходять для I/O-залежних задач (мережеві запити, маршрутизація).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
