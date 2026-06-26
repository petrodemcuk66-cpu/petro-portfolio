import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { name: "Про мене", href: "#about" },
    { name: "Стек", href: "#skills" },
    { name: "Проекти", href: "#portfolio" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#020617]/90 backdrop-blur-md border-b border-[#1e293b]/50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-mono text-lg font-bold text-white z-50 relative">
          <span className="text-[#10b981]">&lt;</span>
          Petro.Demchuk
          <span className="text-[#10b981]">/&gt;</span>
        </a>

        <div className="hidden lg:flex items-center space-x-8 text-sm">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-[#10b981] text-[#10b981] px-4 py-2 rounded-md hover:bg-[#10b981]/10 transition-colors font-medium ml-2"
          >
            Контакти
          </a>
        </div>

        <button
          className="lg:hidden z-50 relative text-slate-300 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-[#020617] border-b border-[#1e293b]/50 p-6 flex flex-col space-y-4 shadow-xl">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-300 hover:text-white text-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-[#10b981] text-[#10b981] px-4 py-3 rounded-md hover:bg-[#10b981]/10 transition-colors text-center font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            Контакти
          </a>
        </div>
      )}
    </nav>
  );
}
