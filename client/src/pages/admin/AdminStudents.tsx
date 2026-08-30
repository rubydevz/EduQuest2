import { useState } from "react";
import { Search, Plus, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_STUDENTS } from "@/lib/mockData";
import { toast } from "sonner";

export default function AdminStudents() {
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("Todos");
  const [filterDisciplina, setFilterDisciplina] = useState("Todos");
  const [students, setStudents] = useState(ADMIN_STUDENTS);
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [viewStudent, setViewStudent] = useState<typeof ADMIN_STUDENTS[0] | null>(null);
  const perPage = 5;

  // Get unique values for filters
  const niveis = ["Todos", ...Array.from(new Set(ADMIN_STUDENTS.map(s => s.nivel)))];
  
  // Disciplinas dinâmicas baseadas no nível selecionado
  const getDisciplinas = () => {
    if (filterNivel === "Todos") {
      return ["Todos", ...Array.from(new Set(ADMIN_STUDENTS.map(s => s.disciplina)))];
    }
    return ["Todos", ...Array.from(new Set(ADMIN_STUDENTS.filter(s => s.nivel === filterNivel).map(s => s.disciplina)))];
  };
  const disciplinas = getDisciplinas();

  const filtered = students.filter(s =>
    (filterNivel === "Todos" || s.nivel === filterNivel) &&
    (filterDisciplina === "Todos" || s.disciplina === filterDisciplina) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.id.includes(search))
  );

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const handleDelete = (id: string) => {
    if (confirm("Remover aluno?")) {
      setStudents(prev => prev.filter(s => s.id !== id));
      toast.success("Aluno removido");
    }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
              Gerenciar <span style={{ color: "var(--eq-gold)" }}>Alunos</span>
            </h1>
            <p className="text-black dark:text-black dark:text-white text-sm">{students.length} alunos cadastrados</p>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient"
            onClick={() => { setShowModal(true); toast.info("Formulário de novo aluno - em breve!"); }}
          >
            <Plus size={18} /> Novo Aluno
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl flex-1" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <Search size={16} className="text-black dark:text-black dark:text-white" />
            <input
              type="text"
              placeholder="Pesquisar por nome ou matrícula..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder-black dark:placeholder-white text-sm"
            />
          </div>
          <select
            value={filterNivel}
            onChange={e => { setFilterNivel(e.target.value); setFilterDisciplina("Todos"); setPage(1); }}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-black dark:text-white outline-none"
            style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
          >
            {niveis.map(n => <option key={n} value={n}>{n === "Todos" ? "Nível: Todos" : `Nível: ${n}`}</option>)}
          </select>
          <select
            value={filterDisciplina}
            onChange={e => { setFilterDisciplina(e.target.value); setPage(1); }}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-black dark:text-white outline-none"
            style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
          >
            {disciplinas.map(d => <option key={d} value={d}>{d === "Todos" ? "Disciplina: Todos" : `Disciplina: ${d}`}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: "rgba(255,255,255,0.05)" }}>
                  {["Matrícula", "Nome", "Nível", "Disciplina", "Média", "Frequência", "Status", "Ações"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-bold text-black dark:text-black dark:text-white uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((s, i) => (
                  <tr key={s.id} className="border-t border-black dark:border-white/5 hover:bg-white dark:bg-slate-900/3 transition-colors" style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)" }}>
                    <td className="px-4 py-3 text-sm text-black dark:text-black dark:text-white font-mono">{s.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                          {s.name.charAt(0)}
                        </div>
                        <span className="text-sm font-semibold text-black dark:text-white">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-black dark:text-black dark:text-white">{s.nivel}</td>
                    <td className="px-4 py-3 text-sm text-black dark:text-black dark:text-white">{s.disciplina}</td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-bold" style={{ color: s.grade >= 9 ? "#00c853" : s.grade >= 7 ? "#f5c518" : "#F44336" }}>
                        {s.grade.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-bold" style={{ color: s.frequencia >= 90 ? "#00c853" : s.frequencia >= 75 ? "#f5c518" : "#F44336" }}>
                        {s.frequencia}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: "rgba(0,200,83,0.15)", color: "var(--eq-green)" }}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setViewStudent(s)} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors" title="Ver detalhes">
                          <Eye size={14} className="text-black dark:text-black dark:text-white" />
                        </button>
                        <button onClick={() => toast.info("Editar aluno - em breve!")} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors" title="Editar">
                          <Pencil size={14} className="text-black dark:text-black dark:text-white" />
                        </button>
                        <button onClick={() => handleDelete(s.id)} className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors" title="Remover">
                          <Trash2 size={14} className="text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-black dark:border-white/10">
            <p className="text-xs text-black dark:text-black dark:text-white">Mostrando {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} de {filtered.length}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 disabled:opacity-30 transition-colors">
                <ChevronLeft size={16} className="text-black dark:text-black dark:text-white dark:text-black dark:text-white" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className="w-8 h-8 rounded-lg text-sm font-bold transition-colors"
                  style={{ background: p === page ? "#2563eb" : "transparent", color: p === page ? "white" : "rgba(255,255,255,0.5)" }}
                >
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 disabled:opacity-30 transition-colors">
                <ChevronRight size={16} className="text-black dark:text-black dark:text-white dark:text-black dark:text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Student Detail Modal */}
        {viewStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }} onClick={() => setViewStudent(null)}>
            <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={e => e.stopPropagation()}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                  {viewStudent.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-black text-black dark:text-white text-lg">{viewStudent.name}</h3>
                  <p className="text-black dark:text-black dark:text-white text-sm">Matrícula: {viewStudent.id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  { label: "Nível", value: viewStudent.nivel },
                  { label: "Disciplina", value: viewStudent.disciplina },
                  { label: "Período", value: viewStudent.period },
                  { label: "Turma", value: viewStudent.turma },
                  { label: "Média Geral", value: viewStudent.grade.toFixed(1) },
                  { label: "Frequência", value: `${viewStudent.frequencia}%` },
                  { label: "Email", value: viewStudent.email },
                  { label: "Status", value: viewStudent.status },
                ].map(f => (
                  <div key={f.label} className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }}>
                    <p className="text-xs text-black dark:text-black dark:text-white">{f.label}</p>
                    <p className="font-semibold text-black dark:text-white">{f.value}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2.5 rounded-xl font-bold text-black dark:text-white" style={{ background: "#2563eb" }} onClick={() => setViewStudent(null)}>
                Fechar
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
