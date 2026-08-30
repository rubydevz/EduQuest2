import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ThumbsUp, MessageCircle, Share2, PenSquare, ChevronDown, ChevronRight } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { POSTS } from "@/lib/mockData";
import { toast } from "sonner";

function FilterSection({ title, options, selected, onSelect }: { title: string; options: string[]; selected: string; onSelect: (v: string) => void }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="mb-4">
      <button className="flex items-center justify-between w-full mb-2" onClick={() => setOpen(!open)}>
        <span className="font-bold text-sm text-black dark:text-black dark:text-white dark:text-black dark:text-white">{title}</span>
        <ChevronDown size={14} className={`text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
          {options.map(opt => (
            <button
              key={opt}
              onClick={() => onSelect(opt)}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${selected === opt ? "text-black dark:text-black dark:text-white dark:text-black dark:text-white font-semibold" : "text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white"}`}
              style={selected === opt ? { background: "rgba(255,255,255,0.1)" } : {}}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Feed() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("TODOS");
  const [nivel, setNivel] = useState("Graduação");
  const [disciplina, setDisciplina] = useState("Português");
  const [ano, setAno] = useState("1 Ano");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredPosts = activeTab === "MINHAS PUBLICAÇÕES"
    ? POSTS.filter(p => p.authorRole === "Aluno")
    : POSTS;

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="flex pt-16">
        {/* Filter Sidebar */}
        <aside
          className="transition-all duration-300 relative"
          style={{
            width: sidebarOpen ? "240px" : "0",
            minWidth: sidebarOpen ? "240px" : "0",
            overflow: sidebarOpen ? "visible" : "hidden",
            background: "var(--eq-card)",
            borderRight: "1px solid rgba(255,255,255,0.08)",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          <button
            className="absolute -right-4 top-6 w-8 h-8 rounded-full flex items-center justify-center z-10 shadow-lg"
            style={{ background: "var(--eq-card)", border: "1px solid rgba(255,255,255,0.15)" }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <ChevronRight size={16} className={`text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white transition-transform ${sidebarOpen ? "rotate-180" : ""}`} />
          </button>

          {sidebarOpen && (
            <div className="p-4">
              <h3 className="font-black text-black dark:text-black dark:text-white dark:text-black dark:text-white mb-4" style={{ fontFamily: "'Fredoka One', cursive" }}>
                Filtrar por Categoria
              </h3>
              <FilterSection
                title="Selecione o nível"
                options={["Graduação", "Ensino Medio", "Ensino Fundamental"]}
                selected={nivel}
                onSelect={setNivel}
              />
              <FilterSection
                title="Selecione a Disciplina"
                options={["Português", "Historia", "Matematica", "Ciências", "Outras Materias"]}
                selected={disciplina}
                onSelect={setDisciplina}
              />
              <FilterSection
                title="Selecione o Ano"
                options={["1 Ano", "2 Ano", "3 Ano"]}
                selected={ano}
                onSelect={setAno}
              />
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 min-w-0">
          {/* Tabs */}
          <div className="flex gap-6 mb-6 border-b border-black dark:border-white/10 pb-2">
            {["FEED", "TODOS", "MINHAS PUBLICAÇÕES"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-bold text-sm pb-2 transition-colors relative ${activeTab === tab ? "text-black dark:text-black dark:text-white dark:text-black dark:text-white" : "text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-black dark:text-white"}`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: "linear-gradient(90deg, #ff8c00, #ff4b8b)" }} />
                )}
              </button>
            ))}
          </div>

          <div className="space-y-4 max-w-2xl">
            {filteredPosts.map(post => (
              <div
                key={post.id}
                className="rounded-2xl overflow-hidden cursor-pointer hover:scale-[1.01] transition-transform"
                style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
                onClick={() => navigate(`/post/${post.id}`)}
              >
                {post.image && <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                      {post.author.charAt(0)}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">
                      <span>{post.author}</span> <span>›</span> <span>{post.discipline}</span> <span>›</span> <span>Postagem</span>
                    </div>
                    <span className="ml-auto text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">{post.date}</span>
                  </div>
                  <h3 className="font-bold text-black dark:text-black dark:text-white dark:text-black dark:text-white text-sm mb-2">{post.title}</h3>
                  <p className="text-black dark:text-black dark:text-white text-xs mb-3 line-clamp-2">{post.excerpt} <span className="font-semibold" style={{ color: "var(--eq-gold)" }}>Ver mais</span></p>
                  <div className="flex items-center gap-1 mb-3 flex-wrap">
                    {(post.hashtags || []).map(h => (
                      <span key={h} className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(245,197,24,0.1)", color: "var(--eq-gold)" }}>{h}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white text-xs">
                    <span className="flex items-center gap-1"><ThumbsUp size={14} /> {post.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle size={14} /> {post.comments}</span>
                    <span className="flex items-center gap-1"><Share2 size={14} /> {post.shares}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* FAB */}
      <Link
        href="/create-post"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl text-black dark:text-white hover:scale-110 transition-transform"
        style={{ background: "#00c853" }}
      >
        <PenSquare size={24} />
      </Link>
    </div>
  );
}
