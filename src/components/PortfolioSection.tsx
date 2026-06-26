import { useState } from "react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "MailForge AI",
    subtitle: "SaaS · AI Email Generator",
    description:
      "Повноцінний SaaS-продукт: генератор email-листів на базі AI з авторизацією, особистим дашбордом, pricing-сторінкою і 6 tone presets. Чиста UI-архітектура на Next.js з mock-AI режимом.",
    tags: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Auth"],
    image: "/screenshots/mailforge.jpg",
    fallbackBg: "from-[#1e1b4b] to-[#0f172a]",
    demoLink: "https://ai-email-generator-mvp.vercel.app/",
    highlights: [
      "Auth + особистий профіль",
      "6 tone presets для листів",
      "Dashboard з historією",
      "Pricing сторінка",
    ],
    color: "#10b981",
  },
  {
    id: 2,
    title: "NexusBank",
    subtitle: "Fintech · Banking Landing",
    description:
      "Преміальний лендінг цифрового банку повністю українською. Мобільний UI-mockup в hero, статистика, секції продуктів і безпеки. Адаптивний дизайн під всі пристрої.",
    tags: ["Next.js", "Tailwind CSS", "Адаптивна верстка", "UI/UX"],
    image: "/screenshots/nexusbank.jpg",
    fallbackBg: "from-[#0c1a3a] to-[#0f172a]",
    demoLink: "https://nexusbank-next.vercel.app/",
    highlights: [
      "Повністю українська мова",
      "Mobile-first дизайн",
      "Фінансовий UI mockup",
      "Smooth scroll + анімації",
    ],
    color: "#0ea5e9",
  },
  {
    id: 3,
    title: "WGT Travel",
    subtitle: "Premium · Travel Agency",
    description:
      "Luxury лендінг для туристичного агентства. Fullscreen фото-hero, серіфна типографія, секції маршрутів, відгуків та бронювання. Різний стиль — доводить гнучкість у дизайні.",
    tags: ["Next.js", "Tailwind CSS", "Premium UI", "SEO"],
    image: "/screenshots/wgt.jpg",
    fallbackBg: "from-[#1a1208] to-[#0f172a]",
    demoLink: "https://wgt-travel-next.vercel.app/",
    highlights: [
      "Luxury / premium стиль",
      "Fullscreen hero із фото",
      "Серіфна типографія",
      "Секція бронювання",
    ],
    color: "#8b5cf6",
  },
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 lg:py-32 border-t border-[#1e293b] relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <div className="text-[#10b981] font-mono text-sm mb-3">// РЕАЛЬНІ ПРОЕКТИ</div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Що я вже зробив
          </h2>
          <p className="text-slate-400 max-w-xl">
            Живі проекти на Vercel — можна відкрити і подивитись прямо зараз.
          </p>
        </div>

        <div className="space-y-20">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [activeTab, setActiveTab] = useState<"about" | "stack" | "highlights">("about");
  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-start`}
    >
      {/* Preview card */}
      <div className="w-full lg:w-1/2 lg:sticky lg:top-28">
        <a
          href={project.demoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block group rounded-xl overflow-hidden border border-[#1e293b] aspect-[16/10] relative"
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.fallbackBg}`}
          />
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 group-hover:opacity-90"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.opacity = "0";
            }}
          />
          <div className="absolute inset-0 bg-[#020617]/0 group-hover:bg-[#020617]/20 transition-all duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#020617]/80 text-white text-sm font-mono px-4 py-2 rounded-full flex items-center gap-2">
              <ExternalLink size={14} />
              Відкрити сайт
            </div>
          </div>
        </a>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2 flex flex-col pt-2">
        <div className="font-mono text-xs mb-2" style={{ color: project.color }}>
          {project.subtitle}
        </div>
        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">{project.title}</h3>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-[#1e293b]/50 border border-[#1e293b] rounded-full text-xs font-mono text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden mb-6">
          <div className="flex border-b border-[#1e293b]">
            {(["about", "stack", "highlights"] as const).map((tab) => {
              const labels = { about: "Опис", stack: "Стек", highlights: "Фічі" };
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  className={`flex-1 py-3 text-sm font-mono transition-colors border-l first:border-l-0 border-[#1e293b] ${
                    isActive
                      ? "bg-[#1e293b]/50 text-white"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {labels[tab]}
                </button>
              );
            })}
          </div>

          <div className="p-6 font-mono text-sm text-slate-400 leading-relaxed min-h-[130px]">
            {activeTab === "about" && (
              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                {project.description}
              </p>
            )}
            {activeTab === "stack" && (
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 border rounded text-xs"
                    style={{ borderColor: project.color + "40", color: project.color }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {activeTab === "highlights" && (
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span style={{ color: project.color }}>✓</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <a
          href={project.demoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-white hover:gap-3 transition-all"
          style={{ color: project.color }}
        >
          Відкрити живий сайт <ExternalLink size={15} />
        </a>
      </div>
    </div>
  );
}
