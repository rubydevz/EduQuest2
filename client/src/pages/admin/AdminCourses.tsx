import { useState } from "react";
import { Search, Plus, Users, BookOpen, Save, X } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_COURSES } from "@/lib/mockData";
import { toast } from "sonner";

type CourseForm = {
  id: string;
  name: string;
  duration: string;
  students: string;
  disciplines: string;
  shift: string;
  coordinator: string;
  area: string;
  color: string;
  nivel: string;
};

const emptyCourseForm = (): CourseForm => ({
  id: "",
  name: "",
  duration: "4 anos",
  students: "120",
  disciplines: "24",
  shift: "Matutino",
  coordinator: "",
  area: "Exatas e Tecnologia",
  color: "#2563eb",
  nivel: "Graduação",
});

export default function AdminCourses() {
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("Todos");
  const [filterArea, setFilterArea] = useState("Todos");
  const [courses, setCourses] = useState(ADMIN_COURSES);
  const [showModal, setShowModal] = useState(false);
  const [courseForm, setCourseForm] = useState<CourseForm>(emptyCourseForm());

  const niveis = ["Todos", ...Array.from(new Set(ADMIN_COURSES.map(c => c.nivel)))];

  const getAreas = () => {
    if (filterNivel === "Todos") {
      return ["Todos", ...Array.from(new Set(ADMIN_COURSES.map(c => c.area)))];
    }
    return ["Todos", ...Array.from(new Set(ADMIN_COURSES.filter(c => c.nivel === filterNivel).map(c => c.area)))];
  };
  const areas = getAreas();

  const filtered = courses.filter(c =>
    (filterNivel === "Todos" || c.nivel === filterNivel) &&
    (filterArea === "Todos" || c.area === filterArea) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSaveCourse = () => {
    if (!courseForm.name.trim() || !courseForm.coordinator.trim()) {
      toast.error("Preencha nome do curso e coordenador.");
      return;
    }

    const newCourse = {
      id: courseForm.id.trim() || `CUR-${Date.now()}`,
      name: courseForm.name.trim(),
      duration: courseForm.duration.trim(),
      students: Number(courseForm.students) || 0,
      disciplines: Number(courseForm.disciplines) || 0,
      shift: courseForm.shift,
      coordinator: courseForm.coordinator.trim(),
      area: courseForm.area,
      color: courseForm.color,
      nivel: courseForm.nivel,
    };

    setCourses(prev => [newCourse, ...prev]);
    setShowModal(false);
    setCourseForm(emptyCourseForm());
    toast.success("Curso cadastrado");
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
              Gerenciar <span style={{ color: "var(--eq-gold)" }}>Cursos</span>
            </h1>
            <p className="text-black dark:text-black dark:text-white text-sm">{courses.length} cursos disponíveis</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient" onClick={() => setShowModal(true)}>
            <Plus size={18} /> Novo Curso
          </button>
        </div>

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
            <div key={c.id} className="p-4 rounded-2xl hover:scale-[1.01] transition-transform cursor-pointer" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={() => toast.info(`Detalhes de ${c.name}`)}>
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

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setShowModal(false)}>
            <div className="w-full max-w-xl rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-xl text-black dark:text-white">Novo curso</h3>
                <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10"><X size={16} className="text-black dark:text-white" /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input value={courseForm.id} onChange={e => setCourseForm({ ...courseForm, id: e.target.value })} placeholder="Código do curso" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.name} onChange={e => setCourseForm({ ...courseForm, name: e.target.value })} placeholder="Nome do curso" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.duration} onChange={e => setCourseForm({ ...courseForm, duration: e.target.value })} placeholder="Duração" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.students} onChange={e => setCourseForm({ ...courseForm, students: e.target.value })} placeholder="Alunos" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.disciplines} onChange={e => setCourseForm({ ...courseForm, disciplines: e.target.value })} placeholder="Disciplinas" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.shift} onChange={e => setCourseForm({ ...courseForm, shift: e.target.value })} placeholder="Turno" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.coordinator} onChange={e => setCourseForm({ ...courseForm, coordinator: e.target.value })} placeholder="Coordenador" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white md:col-span-2" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.area} onChange={e => setCourseForm({ ...courseForm, area: e.target.value })} placeholder="Área" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={courseForm.nivel} onChange={e => setCourseForm({ ...courseForm, nivel: e.target.value })} placeholder="Nível" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <div className="md:col-span-2 flex items-center gap-3">
                  <label className="text-sm font-semibold text-black dark:text-white">Cor</label>
                  <input type="color" value={courseForm.color} onChange={e => setCourseForm({ ...courseForm, color: e.target.value })} className="w-12 h-10 rounded-lg border-0 bg-transparent" />
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-5">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)" }}>Cancelar</button>
                <button onClick={handleSaveCourse} className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-black dark:text-white btn-gradient">
                  <Save size={16} /> Cadastrar
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
