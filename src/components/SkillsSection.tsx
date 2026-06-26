import { Globe, Bot, Zap, Database } from "lucide-react";
import { MouseEvent } from "react";

export default function SkillsSection() {
  const skills = [
    {
      title: "Next.js & React",
      subtitle: "Web Apps & Landing Pages",
      icon: <Globe size={24} className="text-[#10b981]" />,
      accentColor: "text-[#10b981]",
      points: [
        "Next.js 14 App Router / SSR",
        "TypeScript & Tailwind CSS",
        "Адаптивна верстка під ключ",
        "SEO-оптимізація та Lighthouse 90+",
      ],
    },
    {
      title: "Telegram Боти",
      subtitle: "Python & aiogram",
      icon: <Bot size={24} className="text-[#0ea5e9]" />,
      accentColor: "text-[#0ea5e9]",
      points: [
        "aiogram 3.x + FSM логіка",
        "Redis кешування станів",
        "Інтеграція з платіжними API",
        "Адмін-панелі та розсилки",
      ],
    },
    {
      title: "Python Automation",
      subtitle: "Скрипти & Парсери",
      icon: <Zap size={24} className="text-[#8b5cf6]" />,
      accentColor: "text-[#8b5cf6]",
      points: [
        "Playwright / Beautiful Soup",
        "AsyncIO для масштабування",
        "API інтеграції (REST / JSON)",
        "Автоматизація бізнес-процесів",
      ],
    },
    {
      title: "Backend & DB",
      subtitle: "PostgreSQL · FastAPI · Express",
      icon: <Database size={24} className="text-[#10b981]" />,
      accentColor: "text-[#10b981]",
      points: [
        "PostgreSQL / SQLite / SQLAlchemy",
        "REST API на FastAPI / Express",
        "Git · Vercel · VPS деплой",
        "Безпечне зберігання даних",
      ],
    },
  ];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.width / 2, cy = rect.height / 2;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((cy - y) / cy) * 8;
    const ry = ((x - cx) / cx) * 8;
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  };

  return (
    <section id="skills" className="py-20 lg:py-32 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-[#10b981] font-mono text-sm mb-3">// СПЕЦІАЛІЗАЦІЯ</div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Що я вмію та чим займаюсь
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-[#0f172a] border border-[#1e293b] p-6 rounded-xl flex flex-col items-start transition-transform duration-200 cursor-default"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="w-12 h-12 rounded-lg bg-[#020617] border border-[#1e293b] flex items-center justify-center mb-6">
                {skill.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-1">{skill.title}</h3>
              <p className="text-xs font-mono text-slate-500 mb-6 pb-4 border-b border-[#1e293b] w-full">
                {skill.subtitle}
              </p>
              <ul className="space-y-3 w-full">
                {skill.points.map((point, pIdx) => (
                  <li key={pIdx} className="text-slate-400 text-sm flex items-start gap-2">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-current ${skill.accentColor} opacity-60`} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
