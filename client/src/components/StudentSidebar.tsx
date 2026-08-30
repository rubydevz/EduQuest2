import { useState } from "react";
import { ChevronDown, ChevronUp, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { MISSIONS, RANKING, MY_COURSES } from "@/lib/mockData";

function ProgressBar({ value, max, color = "#00c853" }: { value: number; max: number; color?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)", height: "8px" }}>
      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

function Section({ title, children, defaultOpen = true, collapsible = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean; collapsible?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-bold text-lg" style={{ color: "var(--eq-gold)", fontFamily: "'Fredoka One', cursive" }}>{title}</span>
        {collapsible && (
          <button
            className="p-1 transition-colors flex-shrink-0 hover:bg-black/5 dark:hover:bg-white/10 rounded"
            onClick={() => setOpen(!open)}
            style={{ minWidth: "24px", minHeight: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            {open ? <ChevronUp size={16} className="text-slate-900 dark:text-slate-100" style={{ color: "inherit" }} /> : <ChevronDown size={16} className="text-slate-900 dark:text-slate-100" style={{ color: "inherit" }} />}
          </button>
        )}
      </div>
      <div className="transition-all duration-300 overflow-hidden" style={{ maxHeight: open ? "1000px" : "0px" }}>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}

export default function StudentSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const [dailyOpen, setDailyOpen] = useState(true);
  const [weeklyOpen, setWeeklyOpen] = useState(true);

  return (
    <aside
      className="relative transition-all duration-300"
      style={{
        position: "sticky",
        top: "64px",
        width: collapsed ? "48px" : "260px",
        minWidth: collapsed ? "48px" : "260px",
        overflow: "visible",
        background: "var(--eq-card)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        minHeight: "calc(100vh - 64px)",
        height: "calc(100vh - 64px)",
      }}
    >
      {/* Toggle button */}
      <button
        // make the toggle fixed so it always sits above the main content and is clickable
        className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
        style={{
          position: "fixed",
            top: "50%",
            left: collapsed ? "48px" : "260px",
            transform: "translate(-50%, -50%)",
          background: "var(--eq-card)",
          border: "1px solid rgba(255,255,255,0.15)",
          zIndex: 99999,
        }}
        onClick={onToggle}
      >
        <ChevronRight
          size={16}
          className="text-slate-900 dark:text-slate-100 transition-transform"
          style={{ transform: collapsed ? "rotate(0deg)" : "rotate(180deg)" }}
        />
      </button>

      {!collapsed && (
        <div className="p-4 overflow-y-auto" style={{ maxHeight: "calc(100vh - 64px)" }}>
          {/* Missions */}
          <Section title="Missões" collapsible={true}>
            <div className="space-y-3">
              <div className="rounded-xl p-2" style={{ background: "rgba(255,255,255,0.03)" }}>
                <button className="w-full flex items-center justify-between text-xs font-bold text-black dark:text-white mb-2" onClick={() => setDailyOpen(!dailyOpen)}>
                  <span className="flex items-center gap-1">Diária {dailyOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />} </span>
                </button>
                {dailyOpen && MISSIONS.map(m => (
                  <div key={m.id} className="mb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">🎯</span>
                      <span className="text-xs text-black dark:text-white">{m.title}</span>
                    </div>
                    <ProgressBar value={m.progress} max={m.max} />
                    <p className="text-xs text-black dark:text-white mt-0.5">{m.progress}/{m.max}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl p-2" style={{ background: "rgba(255,255,255,0.03)" }}>
                <button className="w-full flex items-center justify-between text-xs font-bold text-black dark:text-white mb-2" onClick={() => setWeeklyOpen(!weeklyOpen)}>
                  <span className="flex items-center gap-1">Semana {weeklyOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />} </span>
                </button>
                {weeklyOpen && MISSIONS.map(m => (
                  <div key={m.id} className="mb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">⏰</span>
                      <span className="text-xs text-black dark:text-white">{m.title}</span>
                    </div>
                    <ProgressBar value={m.progress} max={m.max} />
                    <p className="text-xs text-black dark:text-white mt-0.5">{m.progress}/{m.max}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <div className="border-t border-black dark:border-white/10 mb-4" />

          {/* Ranking */}
          <Section title="Ranking" collapsible={true}>
            <div className="space-y-2">
              {RANKING.slice(0, 3).map(r => (
                <div key={r.position} className="flex items-center gap-2">
                  <span className="text-xs font-bold text-black dark:text-white w-5">{r.position}°</span>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-black dark:text-white" style={{ background: r.position === 1 ? "#f5c518" : r.position === 2 ? "#9e9e9e" : "#cd7f32" }}>
                    {r.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-black dark:text-white truncate">{r.name}</p>
                    <ProgressBar value={r.xp} max={r.maxXp} color={r.position === 1 ? "#f5c518" : "#00c853"} />
                    <p className="text-xs text-black dark:text-white">XP {r.xp}/{r.maxXp}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <div className="border-t border-black dark:border-white/10 mb-4" />

          {/* My Courses */}
          <Section title="Meus Cursos" collapsible={true}>
            <div className="space-y-2">
              {MY_COURSES.map(c => (
                  <Link key={c.id} href={`/discipline/${c.id}`} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-900/5 transition-colors">
                  <span className="text-lg">{c.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-black dark:text-white">{c.name}</p>
                    <p className="text-xs text-black dark:text-white">{c.progress}% completo</p>
                  </div>
                </Link>
              ))}
            </div>
          </Section>
        </div>
      )}
    </aside>
  );
}
