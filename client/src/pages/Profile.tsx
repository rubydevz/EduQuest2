import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Pencil, Award, FileText, BarChart2, BookOpen } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/contexts/PostsContext";
import { ACHIEVEMENTS } from "@/lib/mockData";
import { toast } from "sonner";

type DraftItem = {
  id: string;
  title: string;
  subject: string;
  content: string;
  coverImage?: string | null;
  updatedAt: string;
};

const getDraftKey = (userId?: string) => `eduquest_drafts_${userId ?? "guest"}`;

function ProgressBar({ value, max, color = "#00c853" }: { value: number; max: number; color?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)", height: "6px" }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export default function Profile() {
  const { user, editProfile } = useAuth();
  const { posts, deletePost } = usePosts();
  const [, navigate] = useLocation();
  const isAdmin = user?.role === "admin";
  const [activeTab, setActiveTab] = useState("Conquistas");
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [coverImage, setCoverImage] = useState(user?.coverImage ?? "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80");
  const [drafts, setDrafts] = useState<DraftItem[]>([]);
  const [peopleModal, setPeopleModal] = useState<"following" | "followers" | null>(null);
  const tabs = ["Conquistas", "Certificados", "Relatorios", "Postagens"];

  useEffect(() => {
    setCoverImage(user?.coverImage ?? "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80");
    setName(user?.name ?? "");
    setBio(user?.bio ?? "");
  }, [user?.coverImage, user?.name, user?.bio]);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(getDraftKey(user?.id));
      setDrafts(stored ? JSON.parse(stored) : []);
    } catch {
      setDrafts([]);
    }
  }, [user?.id, activeTab]);

  const handleCoverChange = (value: string) => {
    setCoverImage(value);
    if (editProfile) editProfile({ coverImage: value });
  };

  const handleCoverUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (result) handleCoverChange(result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePerson = (type: "following" | "followers", personId: string) => {
    if (!user || !editProfile) return;

    if (type === "following") {
      const nextList = (user.followingList ?? []).filter(person => person.id !== personId);
      editProfile({
        followingList: nextList,
        following: nextList.length,
      });
      return;
    }

    const nextList = (user.followersList ?? []).filter(person => person.id !== personId);
    editProfile({
      followersList: nextList,
      followers: nextList.length,
    });
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-20 max-w-4xl mx-auto p-4 md:p-6">
        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          {/* Banner */}
          <div className="h-40 relative overflow-visible" style={{ background: "linear-gradient(135deg, #1e3a5f, #2d5a8e)" }}>
            <img
              src={coverImage}
              alt="Banner"
              className="w-full h-full object-cover opacity-60 pointer-events-none"
            />
            <div className="absolute inset-0 z-10 pointer-events-none" />
            <button
              className="absolute bottom-3 right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-black dark:text-white hover:scale-110 transition-transform shadow-lg pointer-events-auto"
              style={{ background: "#00c853" }}
              onClick={() => {
                if (editing) {
                  const url = window.prompt("URL da imagem de capa:");
                  if (url) handleCoverChange(url);
                }
                setEditing(!editing);
              }}
            >
              <Pencil size={16} />
            </button>
            {editing && (
              <div className="absolute bottom-3 left-3 z-20 flex gap-2 pointer-events-auto">
                <input type="file" accept="image/*" className="hidden" id="profile-cover-upload" onChange={handleCoverUpload} />
                <label htmlFor="profile-cover-upload" className="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer shadow-md" style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>
                  Arquivo
                </label>
                <button
                  className="px-3 py-1.5 rounded-full text-xs font-bold shadow-md"
                  style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
                  onClick={() => {
                    const url = window.prompt("Cole a URL da imagem de capa:");
                    if (url) handleCoverChange(url);
                  }}
                >
                  URL
                </button>
              </div>
            )}
          </div>

          <div className="p-6">
            {/* Avatar + Info */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-end -mt-12 mb-4 md:pt-3">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-black dark:text-white border-4 border-[#2a3547] z-10 shrink-0" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                {user?.name?.charAt(0) ?? "A"}
              </div>
              <div className="flex-1 min-w-0 pt-2 md:pt-5">
                <div className="flex flex-wrap items-center gap-4 mb-2">
                  {editing ? (
                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 w-full rounded-xl p-2" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--eq-border)" }}>
                      <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="min-w-0 w-full sm:w-52 px-3 py-2 rounded border border-white/10 bg-white/5 text-black dark:text-white"
                      />
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => { if (editProfile) editProfile({ name, bio, coverImage }); setEditing(false); toast.success("Perfil atualizado"); }}
                          className="px-3 py-2 rounded bg-green-500 text-black font-semibold whitespace-nowrap shadow-sm hover:opacity-90 transition-opacity"
                        >
                          Salvar
                        </button>
                        <button
                          onClick={() => { setName(user?.name ?? ""); setBio(user?.bio ?? ""); setCoverImage(user?.coverImage ?? "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"); setEditing(false); }}
                          className="px-3 py-2 rounded bg-gray-400 text-black font-semibold whitespace-nowrap shadow-sm hover:opacity-90 transition-opacity"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <h2 className="text-xl font-black text-black dark:text-white leading-none">{user?.name ?? "Aluno"}</h2>
                  )}
                </div>

                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <span className="text-sm font-bold" style={{ color: "var(--eq-gold)" }}>CEF {user?.cef ?? 450}</span>
                  <button
                    type="button"
                    onClick={() => setPeopleModal("following")}
                    className="text-sm text-black dark:text-white font-medium hover:opacity-80 transition-opacity"
                  >
                    <span className="font-bold">{user?.following ?? 0}</span> seguindo
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeopleModal("followers")}
                    className="text-sm text-black dark:text-white font-medium hover:opacity-80 transition-opacity"
                  >
                    <span className="font-bold">{user?.followers ?? 0}</span> seguidores
                  </button>
                </div>

                <div className="mb-2">
                  <div className="flex items-center justify-between text-xs text-black dark:text-black dark:text-white mb-1">
                    <span>XP {user?.xp ?? 1000}/{user?.maxXp ?? 1000}</span>
                  </div>
                  <ProgressBar value={user?.xp ?? 1000} max={user?.maxXp ?? 1000} />
                </div>
                <p className="text-sm text-black dark:text-black dark:text-white">{editing ? (<textarea value={bio} onChange={e=>setBio(e.target.value)} className="w-full p-2 rounded resize-y min-h-[86px] border border-white/10 bg-white/5 text-black dark:text-white"/>) : (user?.bio ?? "Sou uma pessoa que gosta de tudo e mais um pouco, mas meus favoritos são jogos, series e pizza.")}</p>
              </div>
            </div>

            {peopleModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setPeopleModal(null)}>
                <div className="w-full max-w-md rounded-2xl p-4" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={e => e.stopPropagation()}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-black text-lg text-black dark:text-white">{peopleModal === "following" ? "Seguindo" : "Seguidores"}</h3>
                    <button type="button" onClick={() => setPeopleModal(null)} className="text-sm font-bold text-black dark:text-white">Fechar</button>
                  </div>
                  <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                    {(peopleModal === "following" ? user?.followingList ?? [] : user?.followersList ?? []).map(person => (
                      <div key={person.id} className="flex items-center gap-3 rounded-xl p-2" style={{ background: "rgba(255,255,255,0.04)" }}>
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: peopleModal === "following" ? "linear-gradient(135deg, #ff8c00, #ff4b8b)" : "linear-gradient(135deg, #00c853, #00a3ff)" }}>
                          {person.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-sm text-black dark:text-white">{person.name}</div>
                          <div className="text-xs opacity-70 text-black dark:text-white">{person.role}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemovePerson(peopleModal ?? "following", person.id)}
                          className="px-2.5 py-1 rounded-full text-xs font-semibold text-black dark:text-white"
                          style={{ background: "rgba(255,255,255,0.12)" }}
                        >
                          Remover
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Divider */}
            <div className="h-px mb-4" style={{ background: "linear-gradient(90deg, #ff8c00, #ff4b8b)" }} />

            {/* Tabs */}
            <div className="flex gap-3 mb-6 flex-wrap">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-4 py-2 rounded-full font-bold text-sm transition-all"
                  style={
                    activeTab === tab
                      ? { background: "#00c853", color: "#000" }
                      : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }
                  }
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "Conquistas" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {ACHIEVEMENTS.map(a => (
                  <div key={a.id} className="badge-card flex-col items-start gap-2 p-3" style={{ opacity: a.unlocked ? 1 : 0.5 }}>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{a.icon}</span>
                      <span className="text-sm font-bold text-black dark:text-white">{a.name}</span>
                    </div>
                    <p className="text-xs text-black dark:text-black dark:text-white">{a.description}</p>
                    <span className="text-xs" style={{ color: a.unlocked ? "#00c853" : "#f5c518" }}>{a.unlocked ? "Desbloqueado" : "Bloqueado"}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Certificados" && (
              <div className="space-y-3">
                {["Matemática Básica", "Português Avançado", "História do Brasil"].map((cert, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--eq-border)" }}>
                    <FileText size={20} style={{ color: "var(--eq-gold)" }} />
                    <div className="flex-1">
                      <p className="font-semibold text-black dark:text-white text-sm">{cert}</p>
                      <p className="text-xs text-black dark:text-black dark:text-white">Concluído em {new Date().toLocaleDateString("pt-BR")}</p>
                    </div>
                    <button className="text-xs px-3 py-1.5 rounded-full font-semibold text-black dark:text-white" style={{ background: "#2563eb" }}>Download</button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Relatorios" && (
              <div className="space-y-3">
                {[
                  { subject: "Matemática", freq: "92%", avg: 9.2, activities: 15 },
                  { subject: "Português", freq: "88%", avg: 8.5, activities: 12 },
                  { subject: "História", freq: "75%", avg: 7.8, activities: 10 },
                ].map((r, i) => (
                  <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--eq-border)" }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-black dark:text-white">{r.subject}</span>
                      <span className="text-sm font-bold" style={{ color: "var(--eq-green)" }}>Média: {r.avg}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-black dark:text-black dark:text-white">
                      <span>Frequência: <strong className="text-black dark:text-black dark:text-white dark:text-black dark:text-white">{r.freq}</strong></span>
                      <span>Atividades: <strong className="text-black dark:text-black dark:text-white dark:text-black dark:text-white">{r.activities}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Postagens" && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <h3 className="font-bold text-black dark:text-white">Rascunhos</h3>
                  {drafts.length === 0 ? (
                    <p className="text-sm text-black dark:text-white">Nenhum rascunho salvo.</p>
                  ) : (
                    drafts.map(draft => (
                      <button
                        key={draft.id}
                        onClick={() => navigate(`/create-post?draft=${draft.id}`)}
                        className="w-full text-left p-4 rounded-xl text-black dark:text-white"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--eq-border)" }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-bold">{draft.title || "Rascunho sem título"}</h4>
                          <span className="text-xs" style={{ color: "var(--eq-gold)" }}>Editar</span>
                        </div>
                        <p className="text-xs mt-1">{draft.subject || "Sem disciplina"} · {draft.updatedAt}</p>
                        <p className="text-sm mt-2 line-clamp-2">{draft.content.replace(/<[^>]+>/g, "").slice(0, 120)}</p>
                      </button>
                    ))
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-black dark:text-white">Minhas postagens</h3>
                  {posts.filter(p => isAdmin || p.author === user?.name).length === 0 ? (
                    <p className="text-black dark:text-black dark:text-white text-sm">Nenhuma postagem ainda. <a href="/create-post" className="underline" style={{ color: "var(--eq-gold)" }}>Criar primeira postagem</a></p>
                  ) : (
                    (posts || []).filter(p => isAdmin || p.author === user?.name).map(p => (
                      <div
                        key={p.id}
                        onClick={() => navigate(`/post/${p.id}`)}
                        className="p-4 rounded-xl cursor-pointer"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--eq-border)" }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-bold">{p.title}</h3>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/create-post?edit=${p.id}`);
                              }}
                              className="px-2 py-1 rounded-full text-xs font-semibold"
                              style={{ background: "rgba(0,200,83,0.2)", color: "#000" }}
                            >
                              Editar
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deletePost(p.id);
                                toast.success("Postagem removida");
                              }}
                              className="px-2 py-1 rounded-full text-xs font-semibold"
                              style={{ background: "rgba(244,63,94,0.18)", color: "#fff" }}
                            >
                              Excluir
                            </button>
                          </div>
                        </div>
                        <div className="text-sm mt-2" dangerouslySetInnerHTML={{ __html: p.content }} />
                        <p className="text-xs text-black dark:text-white mt-2">{p.date}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
