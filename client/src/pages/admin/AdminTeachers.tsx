import { useState } from "react";
import { Search, Plus, Eye, Pencil, Trash2 } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_TEACHERS } from "@/lib/mockData";
import { toast } from "sonner";

export default function AdminTeachers() {
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("Todos");
  const [filterDisciplina, setFilterDisciplina] = useState("Todos");
  const [teachers, setTeachers] = useState(ADMIN_TEACHERS);

  // Get unique values for filters
  const niveis = ["Todos", ...Array.from(new Set(ADMIN_TEACHERS.map(t => t.nivel)))];
  
  // Disciplinas dinamicas baseadas no nivel selecionado
  const getDisciplinas = () => {
    if (filterNivel === "Todos") {
      return ["Todos", ...Array.from(new Set(ADMIN_TEACHERS.map(t => t.disciplina)))];
    }
    return ["Todos", ...Array.from(new Set(ADMIN_TEACHERS.filter(t => t.nivel === filterNivel).map(t => t.disciplina)))];
  };
  const disciplinas = getDisciplinas();

  const filtered = teachers.filter(t =>
    (filterNivel === "Todos" || t.nivel === filterNivel) &&
    (filterDisciplina === "Todos" || t.disciplina === filterDisciplina) &&
    (t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.department.toLowerCase().includes(search.toLowerCase()))
  );

  const handleDelete = (id: string) => {
    if (confirm("Remover professor?")) {
      setTeachers(prev => prev.filter(t => t.id !== id));
      toast.success("Professor removido");
    }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
              Gerenciar <span style={{ color: "var(--eq-gold)" }}>Professores</span>
            </h1>
            <p className="text-black dark:text-black dark:text-white text-sm">{teachers.length} professores cadastrados</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient" onClick={() => toast.info("Adicionar professor - em breve!")}>
            <Plus size={18} /> Novo Professor
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl flex-1" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <Search size={16} className="text-black dark:text-black dark:text-white" />
            <input type="text" placeholder="Pesquisar professor..." value={search} onChange={e => setSearch(e.target.value)} className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder-black dark:placeholder-white text-sm" />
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(t => (
            <div key={t.id} className="p-5 rounded-2xl" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black text-black dark:text-white" style={{ background: "linear-gradient(135deg, #2196F3, #9C27B0)" }}>
                  {t.initials}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-black dark:text-white text-sm">{t.name}</h3>
                  <p className="text-xs text-black dark:text-black dark:text-white">{t.department}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(0,200,83,0.15)", color: "var(--eq-green)" }}>{t.status}</span>
                </div>
              </div>
              <div className="text-xs text-black dark:text-black dark:text-white space-y-1 mb-3">
                <p><span className="text-black dark:text-black dark:text-white">Nível:</span> {t.nivel}</p>
                <p><span className="text-black dark:text-black dark:text-white">Disciplina:</span> {t.disciplina}</p>
                <p><span className="text-black dark:text-black dark:text-white">Email:</span> {t.email}</p>
                <p><span className="text-black dark:text-black dark:text-white">Telefone:</span> {t.phone}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toast.info("Ver detalhes - em breve!")} className="flex-1 py-1.5 rounded-lg text-xs font-bold text-black dark:text-white" style={{ background: "#2563eb" }}>Ver</button>
                <button onClick={() => toast.info("Editar - em breve!")} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors"><Pencil size={14} className="text-black dark:text-black dark:text-white" /></button>
                <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors"><Trash2 size={14} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
