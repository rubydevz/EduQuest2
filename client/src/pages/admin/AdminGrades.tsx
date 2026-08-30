import { useState } from "react";
import { Search, Download } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_GRADES } from "@/lib/mockData";
import { toast } from "sonner";

export default function AdminGrades() {
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("Todos");
  const [filterDisciplina, setFilterDisciplina] = useState("Todos");

  const niveis = ["Todos", ...Array.from(new Set(ADMIN_GRADES.map(g => g.nivel)))];
  
  // Disciplinas dinamicas baseadas no nivel selecionado
  const getDisciplinas = () => {
    if (filterNivel === "Todos") {
      return ["Todos", ...Array.from(new Set(ADMIN_GRADES.map(g => g.discipline)))];
    }
    return ["Todos", ...Array.from(new Set(ADMIN_GRADES.filter(g => g.nivel === filterNivel).map(g => g.discipline)))];
  };
  const disciplinas = getDisciplinas();

  const filtered = ADMIN_GRADES.filter(g =>
    (filterNivel === "Todos" || g.nivel === filterNivel) &&
    (filterDisciplina === "Todos" || g.discipline === filterDisciplina) &&
    (g.student.toLowerCase().includes(search.toLowerCase()) || g.discipline.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
              Gerenciar <span style={{ color: "var(--eq-gold)" }}>Notas</span>
            </h1>
            <p className="text-black dark:text-black dark:text-white text-sm">Registro de avaliações acadêmicas</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white" style={{ background: "#2563eb" }} onClick={() => toast.info("Exportar relatório - em breve!")}>
            <Download size={18} /> Exportar
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl flex-1" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <Search size={16} className="text-black dark:text-black dark:text-white" />
            <input type="text" placeholder="Pesquisar aluno ou disciplina..." value={search} onChange={e => setSearch(e.target.value)} className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder-black dark:placeholder-white text-sm" />
          </div>
          <select
            value={filterNivel}
            onChange={e => { setFilterNivel(e.target.value); setFilterDisciplina("Todos"); }}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-black dark:text-white outline-none"
            style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
          >
            {niveis.map(n => <option key={n} value={n}>{n === "Todos" ? "Nível: Todos" : `Nível: ${n}`}</option>)}
          </select>
          <select
            value={filterDisciplina}
            onChange={e => setFilterDisciplina(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-black dark:text-white outline-none"
            style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
          >
            {disciplinas.map(d => <option key={d} value={d}>{d === "Todos" ? "Disciplina: Todos" : `Disciplina: ${d}`}</option>)}
          </select>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: "rgba(255,255,255,0.05)" }}>
                  {["Aluno", "Disciplina", "Nível", "N1", "N2", "N3", "Média", "Situação"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-bold text-black dark:text-black dark:text-white uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((g, i) => (
                  <tr key={g.id + g.discipline} className="border-t border-black dark:border-white/5 hover:bg-white dark:bg-slate-900/3 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                          {g.student.charAt(0)}
                        </div>
                        <span className="text-sm text-black dark:text-white">{g.student}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-black dark:text-black dark:text-white">{g.discipline}</td>
                    <td className="px-4 py-3 text-sm text-black dark:text-black dark:text-white">{g.nivel}</td>
                    {[g.n1, g.n2, g.n3].map((n, j) => (
                      <td key={j} className="px-4 py-3 text-sm font-semibold" style={{ color: n >= 9 ? "#00c853" : n >= 7 ? "#f5c518" : "#F44336" }}>{n.toFixed(1)}</td>
                    ))}
                    <td className="px-4 py-3 text-sm font-black" style={{ color: g.avg >= 9 ? "#00c853" : g.avg >= 7 ? "#f5c518" : "#F44336" }}>{g.avg.toFixed(1)}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: g.status === "Aprovado" ? "rgba(0,200,83,0.15)" : "rgba(244,67,54,0.15)", color: g.status === "Aprovado" ? "#00c853" : "#F44336" }}>
                        {g.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
