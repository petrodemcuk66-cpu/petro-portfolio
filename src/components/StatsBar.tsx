export default function StatsBar() {
  const stats = [
    { value: "3+", label: "Реальних проекти", color: "text-[#10b981]" },
    { value: "19", label: "Років · Тернопіль", color: "text-slate-300" },
    { value: "Next.js", label: "Основний стек", color: "text-[#0ea5e9]" },
    { value: "24/7", label: "Відповідь за пару годин", color: "text-[#8b5cf6]" },
  ];

  return (
    <div className="border-y border-[#1e293b] bg-[#020617]/50 backdrop-blur-sm relative z-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-[#1e293b]">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center font-mono md:px-4">
              <div className={`text-3xl lg:text-4xl font-bold mb-2 ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-sm text-slate-500 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
