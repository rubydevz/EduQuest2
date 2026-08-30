import { useState } from "react";
import { Trophy, Medal } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { RANKING } from "@/lib/mockData";

function ProgressBar({ value, max, color = "#00c853" }: { value: number; max: number; color?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)", height: "6px" }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

const FULL_RANKING = [
  ...RANKING,
  { position: 6, name: "Fernanda Lima", xp: 880, maxXp: 1000 },
  { position: 7, name: "Lucas Oliveira", xp: 860, maxXp: 1000 },
  { position: 8, name: "Carla Santos", xp: 840, maxXp: 1000 },
  { position: 9, name: "Rafael Costa", xp: 820, maxXp: 1000 },
  { position: 10, name: "Beatriz Alves", xp: 800, maxXp: 1000 },
];

export default function Ranking() {
  const [activeTab, setActiveTab] = useState("Global");
  const tabs = ["Global", "Turma", "Amigos"];

  const medalColor = (pos: number) => {
    if (pos === 1) return "#f5c518";
    if (pos === 2) return "#9e9e9e";
    if (pos === 3) return "#cd7f32";
    return "rgba(255,255,255,0.2)";
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-20 max-w-2xl mx-auto p-4 md:p-6">
        <div className="flex items-center gap-3 mb-6">
          <Trophy size={28} style={{ color: "var(--eq-gold)" }} />
          <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Ranking
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-black dark:border-white/10 pb-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-bold text-sm pb-2 transition-colors relative ${activeTab === tab ? "text-black dark:text-white" : "text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white"}`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: "linear-gradient(90deg, #ff8c00, #ff4b8b)" }} />
              )}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-4 mb-8">
          {/* 2nd */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-black dark:text-white border-4 mb-2" style={{ background: "#9e9e9e", borderColor: "#9e9e9e" }}>
              {FULL_RANKING[1].name.charAt(0)}
            </div>
            <p className="text-xs font-bold text-black dark:text-white text-center">{FULL_RANKING[1].name.split(" ")[0]}</p>
            <div className="w-20 h-16 rounded-t-xl flex items-center justify-center text-2xl font-black" style={{ background: "#9e9e9e", color: "#000" }}>2°</div>
          </div>
          {/* 1st */}
          <div className="flex flex-col items-center">
            <div className="text-2xl mb-1">👑</div>
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-black dark:text-white border-4 mb-2" style={{ background: "var(--eq-gold)", borderColor: "var(--eq-gold)", color: "#1e2a3a" }}>
              {FULL_RANKING[0].name.charAt(0)}
            </div>
            <p className="text-sm font-bold text-black dark:text-white text-center">{FULL_RANKING[0].name.split(" ")[0]}</p>
            <div className="w-24 h-24 rounded-t-xl flex items-center justify-center text-3xl font-black" style={{ background: "var(--eq-gold)", color: "#1e2a3a" }}>1°</div>
          </div>
          {/* 3rd */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-black dark:text-white border-4 mb-2" style={{ background: "#cd7f32", borderColor: "#cd7f32" }}>
              {FULL_RANKING[2].name.charAt(0)}
            </div>
            <p className="text-xs font-bold text-black dark:text-white text-center">{FULL_RANKING[2].name.split(" ")[0]}</p>
            <div className="w-20 h-12 rounded-t-xl flex items-center justify-center text-2xl font-black" style={{ background: "#cd7f32", color: "#000" }}>3°</div>
          </div>
        </div>

        {/* Full List */}
        <div className="space-y-2">
          {FULL_RANKING.map(r => (
            <div key={r.position} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: r.position === 5 ? "rgba(245,197,24,0.1)" : "rgba(255,255,255,0.04)", border: r.position === 5 ? "1px solid rgba(245,197,24,0.3)" : "1px solid rgba(255,255,255,0.06)" }}>
              <span className="text-sm font-black w-7 text-center" style={{ color: medalColor(r.position) }}>{r.position}°</span>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: medalColor(r.position), color: r.position <= 3 ? "#1e2a3a" : "white" }}>
                {r.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-black dark:text-white text-sm truncate">{r.name} {r.position === 5 && <span className="text-xs" style={{ color: "var(--eq-gold)" }}>(Você)</span>}</p>
                <ProgressBar value={r.xp} max={r.maxXp} color={r.position === 1 ? "#f5c518" : "#00c853"} />
                <p className="text-xs text-black dark:text-black dark:text-white">XP {r.xp}/{r.maxXp}</p>
              </div>
              {r.position <= 3 && <Medal size={20} style={{ color: medalColor(r.position) }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
