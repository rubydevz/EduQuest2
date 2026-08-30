import { useState } from "react";
import { Search, Plus, Eye, Pencil, Trash2, ChevronLeft, ChevronRight, Save, X } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { ADMIN_STUDENTS } from "@/lib/mockData";
import { toast } from "sonner";

type StudentForm = {
  id: string;
  name: string;
  course: string;
  period: string;
  grade: string;
  status: string;
  email: string;
  turma: string;
  frequencia: string;
  atividades: string;
  nivel: string;
  disciplina: string;
};

const emptyStudentForm = (): StudentForm => ({
  id: "",
  name: "",
  course: "Engenharia",
  period: "1°",
  grade: "8.0",
  status: "Ativo",
  email: "",
  turma: "ENG-24A",
  frequencia: "90",
  atividades: "10",
  nivel: "Graduação",
  disciplina: "Física I",
});

export default function AdminStudents() {
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("Todos");
  const [filterDisciplina, setFilterDisciplina] = useState("Todos");
  const [students, setStudents] = useState(ADMIN_STUDENTS);
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<typeof ADMIN_STUDENTS[0] | null>(null);
  const [studentForm, setStudentForm] = useState<StudentForm>(emptyStudentForm());
  const [viewStudent, setViewStudent] = useState<typeof ADMIN_STUDENTS[0] | null>(null);
  const perPage = 5;

  const niveis = ["Todos", ...Array.from(new Set(ADMIN_STUDENTS.map(s => s.nivel)))];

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

  const openNewStudentModal = () => {
    setEditingStudent(null);
    setStudentForm(emptyStudentForm());
    setShowModal(true);
  };

  const openEditStudentModal = (student: typeof ADMIN_STUDENTS[0]) => {
    setEditingStudent(student);
    setStudentForm({
      id: student.id,
      name: student.name,
      course: student.course,
      period: student.period,
      grade: String(student.grade),
      status: student.status,
      email: student.email,
      turma: student.turma,
      frequencia: String(student.frequencia),
      atividades: String(student.atividades),
      nivel: student.nivel,
      disciplina: student.disciplina,
    });
    setShowModal(true);
  };

  const handleSaveStudent = () => {
    if (!studentForm.name.trim() || !studentForm.email.trim() || !studentForm.id.trim()) {
      toast.error("Preencha nome, matrícula e e-mail do aluno.");
      return;
    }

    const payload = {
      id: studentForm.id.trim(),
      name: studentForm.name.trim(),
      course: studentForm.course.trim(),
      period: studentForm.period.trim(),
      grade: Number(studentForm.grade) || 0,
      status: studentForm.status,
      email: studentForm.email.trim(),
      turma: studentForm.turma.trim(),
      frequencia: Number(studentForm.frequencia) || 0,
      atividades: Number(studentForm.atividades) || 0,
      nivel: studentForm.nivel,
      disciplina: studentForm.disciplina,
    };

    setStudents(prev => {
      if (editingStudent) {
        return prev.map(student => student.id === editingStudent.id ? payload : student);
      }
      return [payload, ...prev];
    });

    setShowModal(false);
    setEditingStudent(null);
    toast.success(editingStudent ? "Aluno atualizado" : "Aluno cadastrado");
  };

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
            onClick={openNewStudentModal}
          >
            <Plus size={18} /> Novo Aluno
          </button>
        </div>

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
                    <td className="px-4 py-3 text-sm font-mono" style={{ color: "var(--foreground)" }}>{s.id}</td>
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
                        <button onClick={() => openEditStudentModal(s)} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors" title="Editar">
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

          <div className="flex items-center justify-between px-4 py-3 border-t border-black dark:border-white/10">
            <p className="text-xs" style={{ color: "var(--foreground)" }}>Mostrando {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} de {filtered.length}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 disabled:opacity-30 transition-colors">
                <ChevronLeft size={16} className="text-black dark:text-black dark:text-white" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className="w-8 h-8 rounded-lg text-sm font-bold transition-colors"
                  style={{ background: p === page ? "#2563eb" : "transparent", color: p === page ? "white" : "#111827" }}
                >
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-white dark:bg-slate-900/10 disabled:opacity-30 transition-colors">
                <ChevronRight size={16} className="text-black dark:text-black dark:text-white" />
              </button>
            </div>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setShowModal(false)}>
            <div className="w-full max-w-2xl rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-xl text-black dark:text-white">{editingStudent ? "Editar aluno" : "Novo aluno"}</h3>
                <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10"><X size={16} className="text-black dark:text-white" /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input value={studentForm.id} onChange={e => setStudentForm({ ...studentForm, id: e.target.value })} placeholder="Matrícula" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.name} onChange={e => setStudentForm({ ...studentForm, name: e.target.value })} placeholder="Nome" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.course} onChange={e => setStudentForm({ ...studentForm, course: e.target.value })} placeholder="Curso" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.period} onChange={e => setStudentForm({ ...studentForm, period: e.target.value })} placeholder="Período" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.nivel} onChange={e => setStudentForm({ ...studentForm, nivel: e.target.value })} placeholder="Nível" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.disciplina} onChange={e => setStudentForm({ ...studentForm, disciplina: e.target.value })} placeholder="Disciplina" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.turma} onChange={e => setStudentForm({ ...studentForm, turma: e.target.value })} placeholder="Turma" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.email} onChange={e => setStudentForm({ ...studentForm, email: e.target.value })} placeholder="E-mail" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.grade} onChange={e => setStudentForm({ ...studentForm, grade: e.target.value })} placeholder="Média" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.frequencia} onChange={e => setStudentForm({ ...studentForm, frequencia: e.target.value })} placeholder="Frequência (%)" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <input value={studentForm.atividades} onChange={e => setStudentForm({ ...studentForm, atividades: e.target.value })} placeholder="Atividades" className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <select value={studentForm.status} onChange={e => setStudentForm({ ...studentForm, status: e.target.value })} className="px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }}>
                  <option value="Ativo">Ativo</option>
                  <option value="Inativo">Inativo</option>
                  <option value="Em Acompanhamento">Em Acompanhamento</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-5">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)" }}>Cancelar</button>
                <button onClick={handleSaveStudent} className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-black dark:text-white btn-gradient">
                  <Save size={16} /> {editingStudent ? "Salvar" : "Cadastrar"}
                </button>
              </div>
            </div>
          </div>
        )}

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
