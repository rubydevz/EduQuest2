import { useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { POSTS } from "@/lib/mockData";
import { useLocation } from "wouter";

export default function Search() {
  const [query, setQuery] = useState("");
  const [, navigate] = useLocation();

  const results = query.length > 1
    ? POSTS.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        p.author.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-20 max-w-2xl mx-auto p-4 md:p-6">
        <h1 className="text-2xl font-black text-black dark:text-white mb-6" style={{ fontFamily: "'Fredoka One', cursive" }}>
          Pesquisar
        </h1>

        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-full mb-6" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}>
          <SearchIcon size={18} className="text-black dark:text-black dark:text-white" />
          <input
            type="text"
            placeholder="Pesquisar posts, disciplinas, professores..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder-black dark:placeholder-white text-sm"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X size={16} className="text-black dark:text-black dark:text-white hover:text-black dark:text-white" />
            </button>
          )}
        </div>

        {/* Results */}
        {query.length > 1 && (
          <div>
            <p className="text-sm text-black dark:text-black dark:text-white mb-3">{results.length} resultado(s) para "{query}"</p>
            {results.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-200 text-4xl mb-3">🔍</p>
                <p className="text-black dark:text-black dark:text-white">Nenhum resultado encontrado</p>
              </div>
            ) : (
              <div className="space-y-3">
                {results.map(post => (
                  <div
                    key={post.id}
                    className="p-4 rounded-xl cursor-pointer hover:bg-white dark:bg-slate-900/5 transition-colors"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                    onClick={() => navigate(`/post/${post.id}`)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-black dark:text-black dark:text-white">{post.author}</span>
                      <span className="text-xs text-black dark:text-black dark:text-white">·</span>
                      <span className="text-xs text-black dark:text-black dark:text-white">{post.discipline}</span>
                    </div>
                    <h3 className="font-bold text-black dark:text-white text-sm mb-1">{post.title}</h3>
                    <p className="text-xs text-black dark:text-black dark:text-white line-clamp-2">{post.excerpt}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {query.length === 0 && (
          <div>
            <p className="text-sm font-bold text-black dark:text-black dark:text-white mb-3">Pesquisas Recentes</p>
            <div className="space-y-2">
              {["Diagramas de Venn", "Dicas de estudo", "Sistema Solar"].map((s, i) => (
                <button
                  key={i}
                  className="flex items-center gap-3 w-full p-3 rounded-xl text-left hover:bg-white dark:bg-slate-900/5 transition-colors"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                  onClick={() => setQuery(s)}
                >
                  <SearchIcon size={14} className="text-slate-200" />
                  <span className="text-sm text-black dark:text-black dark:text-white">{s}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
