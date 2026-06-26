import { MouseEvent } from "react";

export default function PhilosophySection() {
  const cards = [
    {
      badge: "SOLID",
      title: "Принципи SOLID",
      text: "Кожен клас або функція має одну відповідальність. Слабка зв'язність між компонентами забезпечує легке масштабування та модифікацію системи без зламу існуючого функціоналу.",
      badgeColor: "bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30",
      borderColor: "hover:border-[#10b981]"
    },
    {
      badge: "DRY",
      title: "Don't Repeat Yourself",
      text: "Усунення дублювання логіки шляхом створення абстракцій та перевикористовуваних модулів. Менше коду — менше місць для потенційних багів.",
      badgeColor: "bg-[#0ea5e9]/20 text-[#0ea5e9] border-[#0ea5e9]/30",
      borderColor: "hover:border-[#0ea5e9]"
    },
    {
      badge: "LOG",
      title: "Детальне логування",
      text: "Прозорість виконання процесів у реальному часі. Використання структурованих логів дозволяє швидко локалізувати помилки в production-середовищі.",
      badgeColor: "bg-[#8b5cf6]/20 text-[#8b5cf6] border-[#8b5cf6]/30",
      borderColor: "hover:border-[#8b5cf6]"
    },
    {
      badge: "TEST",
      title: "Unit-тестування",
      text: "Покриття критичних вузлів системи модульними тестами. Автоматизована перевірка гарантує надійність коду під час рефакторингу та додавання нових фіч.",
      badgeColor: "bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30",
      borderColor: "hover:border-[#10b981]"
    }
  ];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', x + 'px');
    e.currentTarget.style.setProperty('--mouse-y', y + 'px');
    const cx = rect.width / 2, cy = rect.height / 2;
    const rx = ((cy - y) / cy) * 10;
    const ry = ((x - cx) / cx) * 10;
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
  };

  return (
    <section id="philosophy" className="py-20 lg:py-40 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-12 text-center">Мої принципи написання коду</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`bg-[#0f172a] border border-[#1e293b] p-8 rounded-xl tilt-card ${card.borderColor} transition-colors duration-300`}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className={`inline-block px-3 py-1 rounded-full border text-xs font-mono mb-4 ${card.badgeColor}`}>
                {card.badge}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
