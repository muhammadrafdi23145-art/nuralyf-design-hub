import Link from "next/link";
import {
  Palette,
  Code2,
  Paintbrush,
  Sparkles,
  LayoutGrid,
  Film,
  ArrowRight,
} from "lucide-react";

const modules = [
  {
    id: "frontend-design",
    title: "Frontend Design",
    desc: "Bold React + Tailwind UI",
    href: "/frontend-design",
    status: "ACTIVE",
    icon: Palette,
  },
  {
    id: "web-artifacts",
    title: "Web Artifacts",
    desc: "shadcn HTML artifacts",
    href: "/web-artifacts",
    status: "ACTIVE",
    icon: Code2,
  },
  {
    id: "canvas-design",
    title: "Canvas Design",
    desc: "Visual art to PNG / PDF",
    href: "/canvas-design",
    status: "ACTIVE",
    icon: Paintbrush,
  },
  {
    id: "algorithmic-art",
    title: "Algorithmic Art",
    desc: "Generative p5.js art",
    href: "/algorithmic-art",
    status: "ACTIVE",
    icon: Sparkles,
  },
  {
    id: "ui-ux-pro-max",
    title: "UI/UX Pro Max",
    desc: "Full design-system intel",
    href: "/ui-ux-pro-max",
    status: "ACTIVE",
    icon: LayoutGrid,
  },
  {
    id: "slack-gif",
    title: "Slack GIF",
    desc: "Slack-ready animated GIFs",
    href: "/slack-gif",
    status: "ACTIVE",
    icon: Film,
  },
];

export default function DesignHubHome() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#4c2612] via-[#6b3416] to-[#3c1d0d] text-[#2b180a] p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex items-center gap-5 mb-10 text-amber-50">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center shadow-lg border-2 border-purple-200/70">
            <Palette className="w-8 h-8 text-white" />
          </div>
          <div>
            <span className="inline-block text-[11px] font-bold tracking-widest uppercase px-3 py-0.5 rounded-full bg-black/30 border border-purple-300/40 text-purple-200 mb-1.5">
              Department 02 / 07
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight">Design</h1>
            <p className="text-amber-100/90 text-sm mt-0.5">
              UI that never looks templated. — Nuralyf Group
            </p>
          </div>
        </header>

        {/* Grid 6 Modul */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const isActive = mod.status === "ACTIVE";
            const CardWrapper = isActive ? Link : "div";

            return (
              <CardWrapper
                key={mod.id}
                href={mod.href}
                className={`rounded-2xl p-6 border-2 transition-all shadow-md ${
                  isActive
                    ? "bg-[#fff3df] border-[#e5c294] hover:border-purple-400 hover:-translate-y-0.5 cursor-pointer"
                    : "bg-[#d8be9f]/85 border-[#b89772] opacity-85"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isActive ? "bg-purple-200 text-purple-900" : "bg-[#c7a884] text-[#4a2e16]"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-extrabold text-[#2b180a]">
                        {mod.title}
                      </h2>
                      <p className="text-xs text-[#6b4423]">{mod.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-purple-500 text-white"
                        : "bg-[#c9ab80] text-[#5c3a1a]"
                    }`}
                  >
                    {mod.status}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#e0be8c]/70 text-xs font-semibold text-[#6b4423]">
                  <span>FastAPI + Gemini AI</span>
                  <span className="inline-flex items-center gap-1">
                    {isActive ? "Buka Modul" : "Segera Hadir"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </CardWrapper>
            );
          })}
        </section>

        {/* Footer */}
        <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-amber-100/80 text-xs">
          <span className="px-4 py-1.5 rounded-full bg-purple-600 text-white font-bold shadow">
            Your design studio
          </span>
          <span>Powered by Next.js · FastAPI · Gemini AI</span>
        </footer>
      </div>
    </main>
  );
}