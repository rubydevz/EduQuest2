import { useState } from "react";
import { Search, Plus, Users, BookOpen } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_COURSES } from "@/lib/mockData";
import { toast } from "sonner";

export default function AdminCourses() {
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("Todos");
  const [filterArea, setFilterArea] = useState("Todos");

  const niveis = ["Todos", ...Array.from(new Set(ADMIN_COURSES.map(c => c.nivel)))];
  
  // Areas dinamicas baseadas no nivel selecionado
  const getAreas = () => {
    if (filterNivel === "Todos") {
      return ["Todos", ...Array.from(new Set(ADMIN_COURSES.map(c => c.area)))];
    }
    return ["Todos", ...Array.from(new Set(ADMIN_COURSES.filter(c => c.nivel === filterNivel).map(c => c.area)))];
  };
  const areas = getAreas();

  const filtered = ADMIN_COURSES.filter(c =>
    (filterNivel === "Todos" || c.nivel === filterNivel) &&
    (filterArea === "Todos" || c.area === filterArea) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
              Gerenciar <span style={{ color: "var(--eq-gold)" }}>Cursos</span>
            </h1>
            <p className="text-black dark:text-black dark:text-white text-sm">{ADMIN_COURSES.length} cursos disponíveis</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient" onClick={() => toast.info("Adicionar curso - em breve!")}>
            <Plus size={18} /> Novo Curso
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl flex-1" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <Search size={16} className="text-black dark:text-black dark:text-white" />
            <input type="text" placeholder="Pesquisar curso..." value={search} onChange={e => setSearch(e.target.value)} className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder-black dark:placeholder-white text-sm" />
          </div>
          <select
            value={filterNivel}
            onChange={e => { setFilterNivel(e.target.value); setFilterArea("Todos"); }}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-black dark:text-white outline-none"
            style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
          >
            {niveis.map(n => <option key={n} value={n}>{n === "Todos" ? "Nível: Todos" : `Nível: ${n}`}</option>)}
          </select>
          <select
            value={filterArea}
            onChange={e => setFilterArea(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-black dark:text-white outline-none"
            style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
          >
            {areas.map(a => <option key={a} value={a}>{a === "Todos" ? "Área: Todos" : `Área: ${a}`}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map(c => (
            <div key={c.id} className="p-4 rounded-2xl hover:scale-[1.01] transition-transform cursor-pointer" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={() => toast.info(`Detalhes de ${c.name} - em breve!`)}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-3 h-12 rounded-full" style={{ background: c.color }} />
                <div className="flex-1">
                  <h3 className="font-bold text-black dark:text-white text-sm">{c.name}</h3>
                  <p className="text-xs text-black dark:text-black dark:text-white">{c.coordinator}</p>
                  <div className="flex gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(245,197,24,0.15)", color: "var(--eq-gold)" }}>{c.nivel}</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1 text-black dark:text-black dark:text-white"><Users size={12} /> {c.students} alunos</div>
                <div className="flex items-center gap-1 text-black dark:text-black dark:text-white"><BookOpen size={12} /> {c.disciplines} disciplinas</div>
                <div className="text-black dark:text-black dark:text-white">Duração: {c.duration}</div>
                <div className="text-black dark:text-black dark:text-white">Turno: {c.shift}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
