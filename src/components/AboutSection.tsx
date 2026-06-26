export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#10b981] to-[#8b5cf6] rounded-xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative rounded-xl overflow-hidden border border-[#1e293b] aspect-[3/4] bg-[#0f172a] flex items-center justify-center">
              <div className="text-center p-8 font-mono space-y-6">
                <div className="text-6xl">👨‍💻</div>
                <div className="space-y-2">
                  <div className="text-[#10b981] text-lg font-bold">Petro Demchuk</div>
                  <div className="text-slate-400 text-sm">Full-stack Developer</div>
                  <div className="text-slate-500 text-xs">Тернопіль, Україна · 19 років</div>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Next.js", "React", "Python", "TypeScript"].map((t) => (
                    <span key={t} className="px-2 py-1 bg-[#1e293b] rounded text-xs text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block text-[#10b981] font-mono text-sm">
              // ПРО МЕНЕ
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Роблю сайти, боти та продукти — з нуля і під ключ
            </h2>

            <div className="space-y-5 text-slate-400 text-lg leading-relaxed">
              <p>
                Мені 19 років, я з Тернополя і вже рік активно займаюсь веб-розробкою. За цей час зробив повноцінні Next.js продукти — від SaaS-застосунку з авторизацією та дашбордом до преміального лендінгу для туристичного агентства.
              </p>
              <p>
                Паралельно пишу Telegram-боти на Python з aiogram і Redis, автоматизую рутинні процеси, роблю парсери та API-інтеграції. Якщо задачу можна автоматизувати — я знайду як.
              </p>
              <p>
                Працюю через <span className="text-white font-medium">Сейф на Freelancehunt</span> — безпечно для обох сторін. Відповідаю швидко, здаю в строк, передаю повний вихідний код.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Спеціалізація", value: "Next.js · React · Python" },
                { label: "Локація", value: "Тернопіль, Україна" },
                { label: "Статус", value: "Вільний для проектів" },
                { label: "Час відповіді", value: "До кількох годин" },
              ].map((item) => (
                <div key={item.label} className="bg-[#0f172a] border border-[#1e293b] rounded-lg p-4">
                  <div className="text-xs text-slate-500 font-mono uppercase mb-1">{item.label}</div>
                  <div className="text-white text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
