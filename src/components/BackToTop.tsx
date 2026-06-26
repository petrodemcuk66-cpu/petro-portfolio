import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  scrollPercent: number;
  show: boolean;
}

export default function BackToTop({ scrollPercent, show }: BackToTopProps) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference - (scrollPercent / 100) * circumference;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={`fixed bottom-8 right-8 z-50 transition-all duration-300 transform ${show ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'}`}
      onClick={scrollToTop}
      data-testid="button-back-to-top"
      aria-label="Back to top"
    >
      <div className="relative w-16 h-16 bg-[#0f172a] rounded-full border border-[#1e293b] flex items-center justify-center shadow-xl hover:bg-[#1e293b] transition-colors group">
        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#1e293b"
            strokeWidth="3"
          />
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            className="transition-all duration-100"
          />
        </svg>
        <ArrowUp size={20} className="text-[#10b981] group-hover:text-white transition-colors" />
      </div>
    </button>
  );
}
