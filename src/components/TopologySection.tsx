import { useState } from "react";

type NodeId = 'api' | 'ui' | 'cpp';

export default function TopologySection() {
  const [activeNode, setActiveNode] = useState<NodeId>('ui');

  return (
    <section id="tech-topology" className="py-20 lg:py-40 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-16">Архітектурна топологія систем</h2>
        
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: SVG Diagram (Sticky) */}
          <div className="lg:sticky lg:top-32 bg-[#0f172a] border border-[#1e293b] rounded-xl p-8 aspect-video flex items-center justify-center">
            <svg viewBox="0 0 400 250" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* Connections */}
              <line x1="80" y1="125" x2="200" y2="125" stroke="url(#lineGrad1)" strokeWidth="3" strokeDasharray="5,5" className="animate-[dash_2s_linear_infinite]" />
              <line x1="200" y1="125" x2="320" y2="125" stroke="url(#lineGrad2)" strokeWidth="3" strokeDasharray="5,5" className="animate-[dash_2s_linear_infinite_reverse]" />

              {/* UI Node */}
              <g 
                transform="translate(80, 125)" 
                className="cursor-pointer transition-transform duration-300"
                style={{ transform: activeNode === 'ui' ? 'translate(80px, 125px) scale(1.1)' : 'translate(80px, 125px) scale(1)' }}
                onClick={() => setActiveNode('ui')}
                onMouseEnter={() => setActiveNode('ui')}
              >
                {activeNode === 'ui' && <circle r="45" fill="none" stroke="#8b5cf6" strokeWidth="1" className="animate-ping opacity-30" />}
                <circle r="35" fill="#020617" stroke="#8b5cf6" strokeWidth={activeNode === 'ui' ? '4' : '2'} />
                <text x="0" y="5" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="bold" className="font-mono">Next.js</text>
              </g>

              {/* API Node */}
              <g 
                transform="translate(200, 125)" 
                className="cursor-pointer transition-transform duration-300"
                style={{ transform: activeNode === 'api' ? 'translate(200px, 125px) scale(1.1)' : 'translate(200px, 125px) scale(1)' }}
                onClick={() => setActiveNode('api')}
                onMouseEnter={() => setActiveNode('api')}
              >
                {activeNode === 'api' && <circle r="50" fill="none" stroke="#0ea5e9" strokeWidth="1" className="animate-ping opacity-30" />}
                <circle r="40" fill="#020617" stroke="#0ea5e9" strokeWidth={activeNode === 'api' ? '4' : '2'} />
                <text x="0" y="5" textAnchor="middle" fill="#cbd5e1" fontSize="14" fontWeight="bold" className="font-mono">Python</text>
              </g>

              {/* C++ Node */}
              <g 
                transform="translate(320, 125)" 
                className="cursor-pointer transition-transform duration-300"
                style={{ transform: activeNode === 'cpp' ? 'translate(320px, 125px) scale(1.1)' : 'translate(320px, 125px) scale(1)' }}
                onClick={() => setActiveNode('cpp')}
                onMouseEnter={() => setActiveNode('cpp')}
              >
                {activeNode === 'cpp' && <circle r="45" fill="none" stroke="#10b981" strokeWidth="1" className="animate-ping opacity-30" />}
                <circle r="35" fill="#020617" stroke="#10b981" strokeWidth={activeNode === 'cpp' ? '4' : '2'} />
                <text x="0" y="5" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="bold" className="font-mono">C++</text>
              </g>
            </svg>
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes dash { to { stroke-dashoffset: -10; } }
            `}} />
          </div>

          {/* Right: Descriptions */}
          <div className="space-y-6">
            <div 
              className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer ${activeNode === 'ui' ? 'bg-[#0f172a] border-[#8b5cf6]' : 'bg-[#020617] border-[#1e293b] opacity-60 hover:opacity-100'}`}
              onClick={() => setActiveNode('ui')}
              onMouseEnter={() => setActiveNode('ui')}
            >
              <div className="inline-block px-2 py-1 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] text-xs font-mono mb-3">Client Layer</div>
              <h3 className="text-xl font-bold text-white mb-2">Next.js UI & SSR Engine</h3>
              <p className="text-slate-400">
                Забезпечує рендеринг інтерфейсу на стороні сервера для досягнення максимальної швидкості першого відмальовування (FCP) та покращення SEO. Використовує React Server Components для зменшення обсягу JavaScript на клієнті.
              </p>
            </div>

            <div 
              className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer ${activeNode === 'api' ? 'bg-[#0f172a] border-[#0ea5e9]' : 'bg-[#020617] border-[#1e293b] opacity-60 hover:opacity-100'}`}
              onClick={() => setActiveNode('api')}
              onMouseEnter={() => setActiveNode('api')}
            >
              <div className="inline-block px-2 py-1 rounded bg-[#0ea5e9]/20 text-[#0ea5e9] text-xs font-mono mb-3">Middleware Layer</div>
              <h3 className="text-xl font-bold text-white mb-2">Python AsyncIO Router</h3>
              <p className="text-slate-400">
                Асинхронний оркестратор, що обробляє паралельні запити, парсинг даних та взаємодію з базою даних. Завдяки AsyncIO здатен підтримувати тисячі одночасних з'єднань без блокування Event Loop.
              </p>
            </div>

            <div 
              className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer ${activeNode === 'cpp' ? 'bg-[#0f172a] border-[#10b981]' : 'bg-[#020617] border-[#1e293b] opacity-60 hover:opacity-100'}`}
              onClick={() => setActiveNode('cpp')}
              onMouseEnter={() => setActiveNode('cpp')}
            >
              <div className="inline-block px-2 py-1 rounded bg-[#10b981]/20 text-[#10b981] text-xs font-mono mb-3">Native Layer</div>
              <h3 className="text-xl font-bold text-white mb-2">C++ High Performance Core</h3>
              <p className="text-slate-400">
                Модулі обчислювальної логіки, що вимагають екстремальної швидкодії. Використання bitboard-репрезентацій, RAII для уникнення витоків пам'яті та кастомних аллокаторів для оптимізації роботи з кешем процесора.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
