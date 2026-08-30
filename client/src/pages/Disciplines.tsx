import { Link } from "wouter";
import StudentNavbar from "@/components/StudentNavbar";
import { DISCIPLINES } from "@/lib/mockData";
import { Clock, Users, BookOpen, ChevronRight } from "lucide-react";

export default function Disciplines() {
  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-20 max-w-5xl mx-auto p-4 md:p-6">
        <h1 className="text-2xl font-black text-black dark:text-white mb-6" style={{ fontFamily: "'Fredoka One', cursive" }}>
          Minhas <span style={{ color: "var(--eq-gold)" }}>Disciplinas</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DISCIPLINES.map(d => (
            <Link key={d.id} href={`/discipline/${d.id}`}>
              <div className="p-5 rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-3xl">{d.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-black dark:text-white">{d.name}</h3>
                    <p className="text-sm text-black dark:text-black dark:text-white">Prof. {d.teacher}</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-200" />
                </div>

                <p className="text-xs text-black dark:text-black dark:text-white mb-3 line-clamp-2">{d.description}</p>

                <div className="flex items-center gap-4 text-xs text-black dark:text-black dark:text-white">
                  <span className="flex items-center gap-1"><BookOpen size={12} /> {d.stats.aulas} aulas</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> Prazo: {d.deadline}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
