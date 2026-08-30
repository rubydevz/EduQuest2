import { useState } from "react";
import { Pencil, Award, FileText, BarChart2, BookOpen } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/contexts/PostsContext";
import { ACHIEVEMENTS } from "@/lib/mockData";
import { toast } from "sonner";

function ProgressBar({ value, max, color = "#00c853" }: { value: number; max: number; color?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)", height: "6px" }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export default function Profile() {
  const { user } = useAuth();
  const { posts } = usePosts();
  const [activeTab, setActiveTab] = useState("Conquistas");
  const [editing, setEditing] = useState(false);
  const { editProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const tabs = ["Conquistas", "Certificados", "Relatorios", "Postagens"];

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-20 max-w-4xl mx-auto p-4 md:p-6">
        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          {/* Banner */}
          <div className="h-40 relative" style={{ background: "linear-gradient(135deg, #1e3a5f, #2d5a8e)" }}>
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
              alt="Banner"
              className="w-full h-full object-cover opacity-60"
            />
            <button
              className="absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-black dark:text-white hover:scale-110 transition-transform"
              style={{ background: "#00c853" }}
              onClick={() => setEditing(!editing)}
            >
              <Pencil size={16} />
            </button>
          </div>

          <div className="p-6">
            {/* Avatar + Info */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-end -mt-12 mb-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-black dark:text-white border-4 border-[#2a3547] z-10" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                {user?.name?.charAt(0) ?? "A"}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-1">
                  {editing ? (
                    <div className="flex items-center gap-2">
                      <input value={name} onChange={e => setName(e.target.value)} className="px-3 py-1 rounded" />
                      <button onClick={() => { editProfile && editProfile({ name, bio }); setEditing(false); toast.success("Perfil atualizado"); }} className="px-3 py-1 rounded bg-green-500 text-black">Salvar</button>
                      <button onClick={() => { setName(user?.name ?? ""); setBio(user?.bio ?? ""); setEditing(false); }} className="px-3 py-1 rounded bg-gray-400">Cancelar</button>
                    </div>
                  ) : (
                    <h2 className="text-xl font-black text-black dark:text-white">{user?.name ?? "Aluno"}</h2>
                  )}
                  <span className="text-sm font-bold" style={{ color: "var(--eq-gold)" }}>CEF {user?.cef ?? 450}</span>
                  <span className="text-sm text-black dark:text-black dark:text-white">Segue <strong className="text-black dark:text-black dark:text-white dark:text-black dark:text-white">{user?.following ?? 10}</strong></span>
                  <span className="text-sm text-black dark:text-black dark:text-white">Seguidores <strong className="text-black dark:text-black dark:text-white dark:text-black dark:text-white">{user?.followers ?? 15}</strong></span>
                </div>
                <div className="mb-2">
                  <div className="flex items-center justify-between text-xs text-black dark:text-black dark:text-white mb-1">
                    <span>XP {user?.xp ?? 1000}/{user?.maxXp ?? 1000}</span>
                  </div>
                  <ProgressBar value={user?.xp ?? 1000} max={user?.maxXp ?? 1000} />
                </div>
                <p className="text-sm text-black dark:text-black dark:text-white">{editing ? (<textarea value={bio} onChange={e=>setBio(e.target.value)} className="w-full p-2 rounded"/>) : (user?.bio ?? "Sou uma pessoa que gosta de tudo e mais um pouco, mas meus favoritos são jogos, series e pizza.")}</p>
              </div>
            </div>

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
              <div className="space-y-3">
                {posts.filter(p=>p.author===user?.name).length===0 ? (
                  <p className="text-black dark:text-black dark:text-white text-sm">Nenhuma postagem ainda. <a href="/create-post" className="underline" style={{ color: "var(--eq-gold)" }}>Criar primeira postagem</a></p>
                ) : (
                  (posts || []).filter(p=>p.author===user?.name).map(p=> (
                    <div key={p.id} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--eq-border)" }}>
                      <h3 className="font-bold">{p.title}</h3>
                      <div className="text-sm" dangerouslySetInnerHTML={{__html:p.content}} />
                      <p className="text-xs text-black dark:text-white mt-2">{p.date}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
