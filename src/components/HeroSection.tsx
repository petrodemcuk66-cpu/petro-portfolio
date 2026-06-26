import ParticleCanvas from "./ParticleCanvas";
import { ExternalLink, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#10b981]/15 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#0ea5e9]/10 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <ParticleCanvas />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center space-x-2 bg-[#0f172a] border border-[#1e293b] px-4 py-2 rounded-full text-sm font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span>Вільний для нових проектів · Тернопіль, Україна</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Будую сайти,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] via-[#0ea5e9] to-[#8b5cf6]">
              що продають.
            </span>
            <br />
            Боти, що{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#0ea5e9]">
              автоматизують.
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            Full-stack розробник з Тернополя. Спеціалізуюсь на Next.js/React веб-продуктах, Telegram-ботах та Python-автоматизації. Роблю швидко, чисто і з увагою до деталей.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 bg-[#10b981] text-[#020617] px-8 py-3 rounded-md font-bold hover:bg-[#059669] transition-colors"
            >
              Переглянути проекти <ArrowRight size={16} />
            </a>
            <a
              href="https://freelancehunt.com/freelancer/petro_demchuk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[#1e293b] bg-[#0f172a] text-white px-8 py-3 rounded-md font-medium hover:bg-[#1e293b] transition-colors"
              data-testid="link-freelancehunt"
            >
              <ExternalLink size={16} />
              Профіль Freelancehunt
            </a>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {["Next.js", "React", "TypeScript", "Python", "Telegram Bot", "PostgreSQL"].map((tag) => (
              <span key={tag} className="px-3 py-1 bg-[#0f172a] border border-[#1e293b] rounded-full text-xs font-mono text-slate-400">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div
            className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden shadow-2xl transition-transform duration-200"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const cx = rect.width / 2, cy = rect.height / 2;
              const rx = ((cy - y) / cy) * 6;
              const ry = ((x - cx) / cx) * 6;
              e.currentTarget.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
            }}
          >
            <div className="bg-[#020617] px-4 py-3 border-b border-[#1e293b] flex items-center space-x-2">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 text-center text-xs font-mono text-slate-500">
                petro@dev ~ status
              </div>
            </div>
            <div className="p-6 font-mono text-sm space-y-4">
              <div className="text-slate-300">
                <span className="text-[#10b981]">petro</span>
                <span className="text-slate-500">@dev</span>
                <span className="text-slate-600"> $ </span>
                whoami
              </div>
              <div className="space-y-2 text-slate-400 pl-2">
                <div className="flex items-start gap-3">
                  <span className="text-[#10b981]">→</span>
                  <span>Full-stack Next.js розробник</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#10b981]">→</span>
                  <span>Python automation &amp; Telegram bots</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#10b981]">→</span>
                  <span>Landing pages &amp; SaaS products</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#10b981]">→</span>
                  <span>19 років · Тернопіль · Фріланс</span>
                </div>
              </div>
              <div className="border-t border-[#1e293b] pt-4 text-slate-300">
                <span className="text-[#10b981]">petro</span>
                <span className="text-slate-500">@dev</span>
                <span className="text-slate-600"> $ </span>
                <span className="inline-block w-2 h-4 bg-[#10b981] animate-pulse align-middle ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
