export default function Footer() {
  return (
    <footer className="border-t border-[#1e293b] bg-[#020617] py-8 relative z-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500 font-mono text-center md:text-left">
          © 2026 Петро Демчук · Full-stack розробник · Тернопіль, Україна
        </p>
        <div className="flex items-center gap-6 text-sm font-mono">
          <a
            href="https://t.me/petyademm"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-[#10b981] transition-colors"
          >
            Telegram
          </a>
          <a
            href="https://freelancehunt.com/freelancer/petro_demchuk.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-[#10b981] transition-colors"
          >
            Freelancehunt
          </a>
        </div>
      </div>
    </footer>
  );
}
