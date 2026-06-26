import { ExternalLink, MapPin, Send } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-32 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="text-[#10b981] font-mono text-sm">// КОНТАКТИ</div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Обговорімо{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] via-[#0ea5e9] to-[#8b5cf6]">
                вашу задачу
              </span>
            </h2>
            <p className="text-lg text-slate-400 max-w-md leading-relaxed">
              Потрібен лендінг, веб-додаток, Telegram-бот або Python-скрипт? Напишіть — обговоримо деталі, строки і ціну.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href="https://t.me/petyademm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#0f172a] border border-[#1e293b] hover:border-[#10b981]/50 px-5 py-4 rounded-xl transition-all group w-full"
              >
                <div className="w-10 h-10 rounded-lg bg-[#10b981]/10 flex items-center justify-center flex-shrink-0">
                  <Send size={18} className="text-[#10b981]" />
                </div>
                <div>
                  <div className="text-white font-medium group-hover:text-[#10b981] transition-colors">
                    Написати в Telegram
                  </div>
                  <div className="text-slate-500 text-sm font-mono">@petyademm</div>
                </div>
              </a>

              <a
                href="https://freelancehunt.com/freelancer/petro_demchuk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#0f172a] border border-[#1e293b] hover:border-[#0ea5e9]/50 px-5 py-4 rounded-xl transition-all group w-full"
              >
                <div className="w-10 h-10 rounded-lg bg-[#0ea5e9]/10 flex items-center justify-center flex-shrink-0">
                  <ExternalLink size={18} className="text-[#0ea5e9]" />
                </div>
                <div>
                  <div className="text-white font-medium group-hover:text-[#0ea5e9] transition-colors">
                    Freelancehunt профіль
                  </div>
                  <div className="text-slate-500 text-sm font-mono">petro_demchuk · Рейтинг 462</div>
                </div>
              </a>

              <div className="flex items-center gap-3 px-5 py-4 rounded-xl border border-[#1e293b] bg-[#0f172a]">
                <div className="w-10 h-10 rounded-lg bg-[#8b5cf6]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-[#8b5cf6]" />
                </div>
                <div>
                  <div className="text-white font-medium">Тернопіль, Україна</div>
                  <div className="text-slate-500 text-sm font-mono">Відповідаю протягом кількох годин</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#10b981]/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div>
                <div className="text-white font-bold text-xl mb-2">Готовий до роботи</div>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                  Зараз вільний для нових проектів
                </div>
              </div>

              <div className="border-t border-[#1e293b] pt-6 space-y-4">
                {[
                  { label: "Лендінг / сайт під ключ", time: "3–7 днів", color: "text-[#10b981]" },
                  { label: "Telegram бот", time: "2–5 днів", color: "text-[#0ea5e9]" },
                  { label: "Python скрипт / парсер", time: "1–3 дні", color: "text-[#8b5cf6]" },
                  { label: "SaaS / веб-додаток", time: "7–14 днів", color: "text-[#10b981]" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">{item.label}</span>
                    <span className={`text-sm font-mono font-medium ${item.color}`}>{item.time}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#1e293b] pt-6">
                <a
                  href="https://t.me/petyademm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#10b981] hover:bg-[#059669] text-[#020617] font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Написати в Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
