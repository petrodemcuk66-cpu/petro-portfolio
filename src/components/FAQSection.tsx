import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Як ви гарантуєте безпеку угоди?",
      a: "Працюю через Сейф (Escrow) на Freelancehunt. Замовник кладе кошти в ескроу до старту, я отримую оплату після підтвердження виконаної роботи. Безпечно для обох сторін.",
    },
    {
      q: "Що ви передаєте після закінчення роботи?",
      a: "Повний вихідний код з коментарями, README з інструкцією по запуску і деплою, всі файли конфігурації. Ви отримуєте 100% власності на код.",
    },
    {
      q: "Скільки коштує лендінг / сайт під ключ?",
      a: "Залежить від складності. Простий односторінковий лендінг — від $50-100. Сайт з кількома секціями і формами — $100-250. Повноцінний веб-додаток з авторизацією і дашбордом — від $300. Завжди обговорюємо деталі перед стартом.",
    },
    {
      q: "Чи допоможете задеплоїти сайт?",
      a: "Так. Деплой на Vercel (для Next.js) або на VPS — входить в роботу. Можу допомогти вибрати і налаштувати хостинг, підключити домен.",
    },
    {
      q: "Скільки часу займає розробка Telegram-бота?",
      a: "Простий бот з командами і FSM-логікою — 2-3 дні. Бот з оплатою, адмін-панеллю і інтеграцією API — 5-7 днів. Після здачі — 14 днів безкоштовної підтримки.",
    },
    {
      q: "Чи можете зробити сайт на CMS (WordPress, тощо)?",
      a: "Я спеціалізуюсь на Next.js / React. Це дає кращу продуктивність і SEO ніж WordPress. Але якщо потрібен простий сайт з адмін-панеллю — можемо обговорити.",
    },
    {
      q: "Чи надаєте підтримку після здачі проекту?",
      a: "Так — 14 днів безкоштовної підтримки після здачі. Виправлю баги, відповім на питання по коду. Подальша підтримка — як окрема задача.",
    },
    {
      q: "Як з вами зв'язатись?",
      a: "Найшвидше — через Telegram (@petro_demchuk). Також доступний на Freelancehunt. Відповідаю протягом кількох годин.",
    },
  ];

  const colors = ["#10b981", "#0ea5e9", "#8b5cf6"];

  return (
    <section id="faq" className="py-20 lg:py-32 border-t border-[#1e293b] relative z-20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-12 text-center">
          <div className="text-[#10b981] font-mono text-sm mb-3">// ЧАСТІ ЗАПИТАННЯ</div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">FAQ</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isActive = activeIndex === idx;
            const color = colors[idx % 3];
            return (
              <div
                key={idx}
                className="bg-[#0f172a] rounded-xl overflow-hidden transition-all duration-300"
                style={{
                  border: `1px solid ${isActive ? color + "60" : "#1e293b"}`,
                }}
              >
                <button
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                  onClick={() => setActiveIndex(isActive ? null : idx)}
                  data-testid={`faq-button-${idx}`}
                >
                  <span className={`font-semibold text-sm sm:text-base ${isActive ? "text-white" : "text-slate-300"}`}>
                    {faq.q}
                  </span>
                  {isActive ? (
                    <ChevronUp size={18} className="text-slate-400 flex-shrink-0 ml-4" />
                  ) : (
                    <ChevronDown size={18} className="text-slate-400 flex-shrink-0 ml-4" />
                  )}
                </button>

                {isActive && (
                  <div className="px-6 pb-5 text-slate-400 leading-relaxed text-sm border-t border-[#1e293b] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
