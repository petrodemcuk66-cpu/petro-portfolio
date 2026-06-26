export default function ChroniclesSection() {
  const cards = [
    {
      badge: "C++ MEMORY MANAGEMENT",
      title: "Чому RAII убезпечує сучасний C++ від витоків пам'яті",
      desc: "Resource Acquisition Is Initialization (RAII) — це парадигма, де життєвий цикл ресурсу прив'язаний до життєвого циклу об'єкта. Завдяки розумним вказівникам (std::unique_ptr) та деструкторам, пам'ять звільняється автоматично при виході з області видимості. Це повністю усуває необхідність ручного виклику delete і гарантує відсутність memory leaks навіть у випадку викидання винятків.",
      color: "text-[#10b981]",
      bg: "bg-[#10b981]/10",
      border: "border-[#10b981]/30 hover:border-[#10b981]"
    },
    {
      badge: "PYTHON CONCURRENCY",
      title: "Чому AsyncIO є ключем до швидкісних парсерів",
      desc: "Для I/O-залежних задач (мережеві запити, завантаження сторінок) багатопоточність не є оптимальною через GIL (Global Interpreter Lock) та витрати на перемикання контексту. AsyncIO використовує Event Loop в одному потоці, дозволяючи виконувати інший код, поки очікується відповідь від сервера. Це дозволяє обробляти тисячі з'єднань одночасно з мінімальними витратами RAM.",
      color: "text-[#0ea5e9]",
      bg: "bg-[#0ea5e9]/10",
      border: "border-[#0ea5e9]/30 hover:border-[#0ea5e9]"
    },
    {
      badge: "WEB RENDERING",
      title: "Server-Side Rendering проти Client-Side Rendering у Next.js",
      desc: "CSR змушує клієнта завантажувати великий бандл JavaScript перед тим, як відрендерити сторінку, що погіршує SEO та збільшує Time To First Byte (TTFB) на мобільних пристроях. SSR у Next.js генерує HTML безпосередньо на сервері. Клієнт отримує вже готову сторінку, що миттєво індексується пошуковиками та забезпечує ідеальний користувацький досвід з перших мілісекунд.",
      color: "text-[#8b5cf6]",
      bg: "bg-[#8b5cf6]/10",
      border: "border-[#8b5cf6]/30 hover:border-[#8b5cf6]"
    }
  ];

  return (
    <section id="chronicles" className="py-20 lg:py-40 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-16 text-center">Практичні нотатки та роздуми</h2>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className={`bg-[#0f172a] border transition-colors duration-300 rounded-xl p-8 flex flex-col h-full ${card.border}`}>
              <div className={`inline-block px-3 py-1 rounded text-xs font-mono mb-6 w-fit ${card.bg} ${card.color}`}>
                {card.badge}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 leading-tight">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm flex-1">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
