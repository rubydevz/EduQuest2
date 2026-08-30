import { useState } from "react";
import { Search, Plus, Eye, Pencil, Trash2, Save, X } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_TEACHERS } from "@/lib/mockData";
import { toast } from "sonner";

type TeacherForm = {
  id: string;
  name: string;
  initials: string;
  department: string;
  disciplines: string;
  status: string;
  email: string;
  phone: string;
  nivel: string;
  disciplina: string;
};

const emptyTeacherForm = (): TeacherForm => ({
  id: "",
  name: "",
  initials: "",
  department: "",
  disciplines: "",
  status: "Ativo",
  email: "",
  phone: "",
  nivel: "Graduação",
  disciplina: "Cálculo I",
});

export default function AdminTeachers() {
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("Todos");
  const [filterDisciplina, setFilterDisciplina] = useState("Todos");
  const [teachers, setTeachers] = useState(ADMIN_TEACHERS);
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<typeof ADMIN_TEACHERS[0] | null>(null);
  const [teacherForm, setTeacherForm] = useState<TeacherForm>(emptyTeacherForm());
  const [viewTeacher, setViewTeacher] = useState<typeof ADMIN_TEACHERS[0] | null>(null);

  const niveis = ["Todos", ...Array.from(new Set(ADMIN_TEACHERS.map(t => t.nivel)))];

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

  const openNewTeacherModal = () => {
    setEditingTeacher(null);
    setTeacherForm(emptyTeacherForm());
    setShowModal(true);
  };

  const openEditTeacherModal = (teacher: typeof ADMIN_TEACHERS[0]) => {
    setEditingTeacher(teacher);
    setTeacherForm({
      id: teacher.id,
      name: teacher.name,
      initials: teacher.initials,
      department: teacher.department,
      disciplines: teacher.disciplines,
      status: teacher.status,
      email: teacher.email,
      phone: teacher.phone,
      nivel: teacher.nivel,
      disciplina: teacher.disciplina,
    });
    setShowModal(true);
  };

  const handleSaveTeacher = () => {
    if (!teacherForm.name.trim() || !teacherForm.email.trim() || !teacherForm.id.trim()) {
      toast.error("Preencha nome, e-mail e ID do professor.");
      return;
    }

    const payload = {
      id: teacherForm.id.trim(),
      name: teacherForm.name.trim(),
      initials: teacherForm.initials.trim() || teacherForm.name.trim().slice(0, 2).toUpperCase(),
      department: teacherForm.department.trim(),
      disciplines: teacherForm.disciplines.trim(),
      status: teacherForm.status,
      email: teacherForm.email.trim(),
      phone: teacherForm.phone.trim(),
      nivel: teacherForm.nivel,
      disciplina: teacherForm.disciplina,
    };

    setTeachers(prev => {
      if (editingTeacher) {
        return prev.map(item => item.id === editingTeacher.id ? payload : item);
      }
      return [payload, ...prev];
    });

    setShowModal(false);
    setEditingTeacher(null);
    toast.success(editingTeacher ? "Professor atualizado" : "Professor cadastrado");
  };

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
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient" onClick={openNewTeacherModal}>
            <Plus size={18} /> Novo Professor
          </button>
        </div>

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
                <button onClick={() => setViewTeacher(t)} className="flex-1 py-1.5 rounded-lg text-xs font-bold text-black dark:text-white" style={{ background: "#2563eb" }}>Ver</button>
                <button onClick={() => openEditTeacherModal(t)} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors"><Pencil size={14} className="text-black dark:text-black dark:text-white" /></button>
                <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors"><Trash2 size={14} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setShowModal(false)}>
            <div className="w-full max-w-2xl rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-xl text-black dark:text-white">{editingTeacher ? "Editar professor" : "Novo professor"}</h3>
                <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10"><X size={16} className="text-black dark:text-white" /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input value={teacherForm.id} onChange={e => setTeacherForm({ ...teacherForm, id: e.target.value })} placeholder="ID" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.name} onChange={e => setTeacherForm({ ...teacherForm, name: e.target.value })} placeholder="Nome" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.initials} onChange={e => setTeacherForm({ ...teacherForm, initials: e.target.value })} placeholder="Iniciais" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.department} onChange={e => setTeacherForm({ ...teacherForm, department: e.target.value })} placeholder="Departamento" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.nivel} onChange={e => setTeacherForm({ ...teacherForm, nivel: e.target.value })} placeholder="Nível" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.disciplina} onChange={e => setTeacherForm({ ...teacherForm, disciplina: e.target.value })} placeholder="Disciplina" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.email} onChange={e => setTeacherForm({ ...teacherForm, email: e.target.value })} placeholder="E-mail" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white md:col-span-2" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.phone} onChange={e => setTeacherForm({ ...teacherForm, phone: e.target.value })} placeholder="Telefone" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white md:col-span-2" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={teacherForm.disciplines} onChange={e => setTeacherForm({ ...teacherForm, disciplines: e.target.value })} placeholder="Disciplinas" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white md:col-span-2" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <select value={teacherForm.status} onChange={e => setTeacherForm({ ...teacherForm, status: e.target.value })} className="px-3 py-2 rounded-xl text-sm text-black dark:text-white md:col-span-2" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }}>
                  <option value="Ativo">Ativo</option>
                  <option value="Inativo">Inativo</option>
                  <option value="Afastado">Afastado</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-5">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)" }}>Cancelar</button>
                <button onClick={handleSaveTeacher} className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-black dark:text-white btn-gradient">
                  <Save size={16} /> {editingTeacher ? "Salvar" : "Cadastrar"}
                </button>
              </div>
            </div>
          </div>
        )}

        {viewTeacher && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }} onClick={() => setViewTeacher(null)}>
            <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={e => e.stopPropagation()}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #2196F3, #9C27B0)" }}>
                  {viewTeacher.initials}
                </div>
                <div>
                  <h3 className="font-black text-black dark:text-white text-lg">{viewTeacher.name}</h3>
                  <p className="text-black dark:text-black dark:text-white text-sm">{viewTeacher.department}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-black dark:text-black dark:text-white"><strong className="text-black dark:text-white">Nível:</strong> {viewTeacher.nivel}</p>
                <p className="text-black dark:text-black dark:text-white"><strong className="text-black dark:text-white">Disciplina:</strong> {viewTeacher.disciplina}</p>
                <p className="text-black dark:text-black dark:text-white"><strong className="text-black dark:text-white">Email:</strong> {viewTeacher.email}</p>
                <p className="text-black dark:text-black dark:text-white"><strong className="text-black dark:text-white">Telefone:</strong> {viewTeacher.phone}</p>
                <p className="text-black dark:text-black dark:text-white"><strong className="text-black dark:text-white">Disciplinas:</strong> {viewTeacher.disciplines}</p>
              </div>
              <button className="w-full mt-4 py-2.5 rounded-xl font-bold text-black dark:text-white" style={{ background: "#2563eb" }} onClick={() => setViewTeacher(null)}>
                Fechar
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
