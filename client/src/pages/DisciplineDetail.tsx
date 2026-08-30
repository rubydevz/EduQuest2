import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { ArrowLeft, ChevronDown, ChevronUp, Search } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { DISCIPLINES, RANKING } from "@/lib/mockData";
import { toast } from "sonner";

function ProgressBar({ value, max, color = "#00c853" }: { value: number; max: number; color?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)", height: "8px" }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export default function DisciplineDetail() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const discipline = DISCIPLINES.find(d => d.id === params.id) ?? DISCIPLINES[0];
  const [activeTab, setActiveTab] = useState("Atividades");
  const [openTopics, setOpenTopics] = useState<string[]>([discipline.topics[0]?.id ?? ""]);
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [responseText, setResponseText] = useState("");
  const [questions, setQuestions] = useState<{ id: string; text: string; answered: boolean; date: string; author?: string; response?: string }[]>(() => {
    try {
      const raw = sessionStorage.getItem(`eduquest_questions_${discipline.id}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: "q-demo-1", text: "Como resolver esse exercício de funções do segundo grau sem se perder no cálculo?", answered: false, date: "Hoje, 09:15", author: "Você" },
      { id: "q-demo-2", text: "Existe uma dica para memorizar as principais datas da Revolução Francesa?", answered: true, date: "Ontem, 18:20", author: "Ana", response: "Tente montar uma linha do tempo com eventos-chave e associar imagens para memorizar." },
      { id: "q-demo-3", text: "Qual é a melhor estratégia para revisar antes da prova de geometria?", answered: false, date: "Hoje, 11:40", author: "Pedro" },
    ];
  });

  const persistQuestions = (next: typeof questions) => {
    setQuestions(next);
    try { sessionStorage.setItem(`eduquest_questions_${discipline.id}`, JSON.stringify(next)); } catch {}
  };

  const toggleTopic = (id: string) => {
    setOpenTopics(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const tabs = ["Atividades", "Duvidas", "Ranking", "Certificados"];

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="flex pt-16">
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 min-w-0">
          <button onClick={() => navigate("/disciplines")} className="flex items-center gap-2 text-black dark:text-black dark:text-white hover:text-black dark:text-white mb-4 transition-colors">
            <ArrowLeft size={18} />
          </button>

          {/* Header */}
          <div className="flex items-start gap-3 mb-4">
            <span className="text-4xl">{discipline.icon}</span>
            <div>
              <h1 className="text-xl font-black text-black dark:text-white">{discipline.name}</h1>
              <div className="flex items-center gap-4 text-sm text-black dark:text-black dark:text-white mt-1">
                <span><strong className="text-black dark:text-black dark:text-white dark:text-black dark:text-white">Professor:</strong> {discipline.teacher}</span>
                <span><strong className="text-black dark:text-black dark:text-white dark:text-black dark:text-white">Prazo Final:</strong> {discipline.deadline}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-4 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="text-sm text-black dark:text-black dark:text-white leading-relaxed">
              {expanded ? discipline.description : discipline.description.slice(0, 150) + "..."}
              <button onClick={() => setExpanded(!expanded)} className="ml-1 font-semibold" style={{ color: "var(--eq-gold)" }}>
                {expanded ? "Ver menos" : "Ver mais"}
              </button>
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 mb-4 border-b border-black dark:border-white/10 pb-2">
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

          {/* Stats */}
          {activeTab === "Atividades" && (
            <div className="flex items-center gap-2 text-xs text-black dark:text-black dark:text-white mb-4 flex-wrap">
              <span className="font-semibold text-black dark:text-white">{discipline.stats.aulas} Aulas</span>
              <span>›</span>
              <span>{discipline.stats.exercicios} Exercícios</span>
              <span>›</span>
              <span>{discipline.stats.tarefas} Tarefas</span>
              <span>›</span>
              <span>{discipline.stats.relatorios} Relatórios</span>
            </div>
          )}

          {/* Tab Content */}
          {activeTab === "Atividades" && (
            <div className="space-y-3">
              {discipline.topics.map(topic => (
                <div key={topic.id} className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--eq-border)" }}>
                  <button
                    className="w-full flex items-center gap-3 p-4 text-left hover:bg-white dark:bg-slate-900/5 transition-colors"
                    style={{ background: "rgba(255,255,255,0.04)" }}
                    onClick={() => toggleTopic(topic.id)}
                  >
                    {openTopics.includes(topic.id) ? <ChevronUp size={18} className="text-black dark:text-black dark:text-white" /> : <ChevronDown size={18} className="text-black dark:text-black dark:text-white" />}
                    <div className="w-5 h-5 rounded-full border-2 border-black dark:border-white/30" />
                    <span className="font-bold text-black dark:text-white">{topic.name}</span>
                    {topic.completed && <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(0,200,83,0.2)", color: "var(--eq-green)" }}>Concluído</span>}
                  </button>

                  {openTopics.includes(topic.id) && (
                    <div className="p-3 space-y-2" style={{ background: "rgba(0,0,0,0.1)" }}>
                      {topic.activities.map(act => (
                        <div key={act.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
                          <span className="text-2xl">{act.icon}</span>
                          <span className="flex-1 text-sm text-black dark:text-white font-medium">{act.name}</span>
                          <button
                            className="px-4 py-1.5 rounded-full text-sm font-bold text-black dark:text-white btn-gradient"
                            onClick={() => toast.success(`Iniciando: ${act.name}! +10 XP`)}
                          >
                            Iniciar
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "Duvidas" && (
            <div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-full mb-4" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }}>
                <Search size={16} className="text-black dark:text-black dark:text-white" />
                <input
                  type="text"
                  placeholder="Pesquisar"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder-black dark:placeholder-white text-sm"
                />
              </div>

              <div className="space-y-3">
                {questions
                  .filter(q => q.text.toLowerCase().includes(search.toLowerCase()))
                  .map(q => {
                    const isSelected = selectedQuestionId === q.id;
                    const isMine = q.author === "Você";

                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl cursor-pointer transition-colors ${q.answered ? "bg-green-50" : "hover:bg-white dark:bg-slate-900/5"}`}
                        style={{ background: q.answered ? "rgba(0,200,83,0.06)" : "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                        onClick={() => {
                          setSelectedQuestionId(q.id);
                          setResponseText("");
                        }}
                      >
                        <p className="text-sm text-black dark:text-black dark:text-white">{q.text}</p>
                        <p className="text-xs text-black dark:text-black dark:text-white mt-1">{q.author || "Aluno"} · {q.answered ? "Respondida" : "Sem resposta"} · {q.date}</p>

                        {isSelected && (
                          <div className="mt-3 pt-3 border-t border-slate-400/20">
                            {q.response && <p className="text-sm text-black dark:text-white mb-3">Resposta: {q.response}</p>}
                            <textarea
                              value={responseText}
                              onChange={e => setResponseText(e.target.value)}
                              rows={3}
                              placeholder={isMine ? "Resposta da sua própria dúvida..." : "Escreva uma resposta para esta dúvida..."}
                              className="w-full p-3 rounded text-sm"
                              onClick={(e) => e.stopPropagation()}
                            />
                            <div className="flex justify-end mt-2">
                              <button
                                className="px-4 py-2 rounded-full btn-gradient text-black"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (!responseText.trim()) {
                                    toast.error("Digite uma resposta");
                                    return;
                                  }
                                  const next = questions.map(item => item.id === q.id ? { ...item, answered: true, response: responseText.trim(), author: item.author || "Você" } : item);
                                  persistQuestions(next);
                                  setSelectedQuestionId(q.id);
                                  setResponseText("");
                                  toast.success("Resposta enviada");
                                }}
                              >
                                {isMine ? "Salvar resposta" : "Responder"}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                <div className="mt-2 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <textarea
                    value={questionText}
                    onChange={e => setQuestionText(e.target.value)}
                    placeholder="Faça uma pergunta para a turma ou professor..."
                    className="w-full p-3 rounded"
                    rows={3}
                  />
                  <div className="flex gap-2 mt-2">
                    <button
                      className="px-4 py-2 rounded-full btn-gradient text-black"
                      onClick={() => {
                        if (!questionText.trim()) {
                          toast.error("Digite uma pergunta");
                          return;
                        }
                        const next = [{ id: String(Date.now()), text: questionText.trim(), answered: false, date: new Date().toLocaleString("pt-BR"), author: "Você" }, ...questions];
                        persistQuestions(next);
                        setQuestionText("");
                        toast.success("Pergunta enviada");
                      }}
                    >
                      Enviar Pergunta
                    </button>
                    <button className="px-4 py-2 rounded-full" onClick={() => setQuestionText("")}>Cancelar</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Ranking" && (
            <div className="space-y-3">
              {RANKING.map(r => (
                <div key={r.position} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span className="text-lg font-black w-8 text-center" style={{ color: r.position <= 3 ? "#f5c518" : "rgba(255,255,255,0.4)" }}>{r.position}°</span>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-black dark:text-white" style={{ background: r.position === 1 ? "#f5c518" : r.position === 2 ? "#9e9e9e" : r.position === 3 ? "#cd7f32" : "rgba(255,255,255,0.2)", color: r.position <= 3 ? "#1e2a3a" : "white" }}>
                    {r.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-black dark:text-white text-sm">{r.name}</p>
                    <ProgressBar value={r.xp} max={r.maxXp} color={r.position === 1 ? "#f5c518" : "#00c853"} />
                    <p className="text-xs text-black dark:text-black dark:text-white">XP {r.xp}/{r.maxXp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Certificados" && (
            <div className="space-y-3">
              <div className="p-6 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="text-black dark:text-black dark:text-white mb-2">Complete todas as atividades para ganhar o certificado!</p>
                <div className="flex items-center justify-center gap-2 text-sm text-black dark:text-black dark:text-white">
                  <span>Progresso: 0/{discipline.topics.length} tópicos</span>
                </div>
                <ProgressBar value={0} max={discipline.topics.length} />
              </div>
            </div>
          )}
        </main>

        {/* Right Sidebar - Missions & Deadlines */}
        <aside className="hidden lg:block w-72 p-4 border-l border-black dark:border-white/08" style={{ background: "var(--eq-card)", minHeight: "calc(100vh - 64px)" }}>
          <h3 className="font-black text-xl mb-4" style={{ color: "var(--eq-gold)", fontFamily: "'Fredoka One', cursive" }}>Missões</h3>
          <div className="mb-4">
            <p className="text-sm font-bold text-black dark:text-black dark:text-white mb-2">Diária ↓</p>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm">🎯</span>
              <span className="text-xs text-black dark:text-black dark:text-white">Resolva 2 exercícios</span>
            </div>
            <ProgressBar value={0} max={10} />
            <p className="text-xs text-black dark:text-black dark:text-white mt-0.5">0/10</p>
          </div>
          <div className="mb-6">
            <p className="text-sm font-bold text-black dark:text-black dark:text-white mb-2">Semana ↓</p>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm">⏰</span>
              <span className="text-xs text-black dark:text-black dark:text-white">Entregar atividade de historia</span>
            </div>
            <ProgressBar value={0} max={10} />
            <p className="text-xs text-black dark:text-black dark:text-white mt-0.5">0/10</p>
          </div>

          <h3 className="font-black text-xl mb-4" style={{ color: "var(--eq-gold)", fontFamily: "'Fredoka One', cursive" }}>Prazos</h3>
          <div className="space-y-3">
            {discipline.deadlines.map((d, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="text-xs text-black dark:text-black dark:text-white w-20 flex-shrink-0">
                  <p>{d.date}</p>
                  <p>{d.time}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-black dark:text-white">{d.name}</p>
                  <p className="text-xs text-black dark:text-black dark:text-white">XP {d.xp}</p>
                  <ProgressBar value={d.completed ? 1 : 0} max={1} color="#00c853" />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
