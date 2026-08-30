import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { ArrowLeft, ThumbsUp, MessageCircle, Share2, Eye, UserPlus, ChevronLeft, ChevronRight, Pencil } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/contexts/PostsContext";
import { POSTS } from "@/lib/mockData";
import { toast } from "sonner";

export default function PostView() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { posts, deletePost } = usePosts();
  const isAdmin = user?.role === "admin";
  const post = posts.find(p => p.id === params.id) ?? posts[0] ?? POSTS.find(p => p.id === params.id) ?? POSTS[0];
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes ?? 0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(Array.isArray((post as any).commentList) ? (post as any).commentList : []);
  const [following, setFollowing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleComment = () => {
    if (!comment.trim()) return;
    const newComment = {
      id: `c${Date.now()}`,
      author: "Você",
      date: new Date().toLocaleDateString("pt-BR") + " " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      content: comment,
      likes: 0,
    };
    setComments([...comments, newComment]);
    setComment("");
    toast.success("Comentário adicionado! +5 XP");
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-16 max-w-3xl mx-auto p-4 md:p-6">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white mb-4 transition-colors">
          <ArrowLeft size={20} />
        </button>

        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          {post.image && (
            <img src={post.image} alt={post.title} className="w-full h-64 md:h-80 object-cover" />
          )}

          <div className="p-6">
            {/* Author */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">
                    <span>{post.author}</span> <span>›</span> <span>{post.discipline}</span> <span>›</span> <span>Postagem</span>
                  </div>
                  <p className="text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">{post.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {(user && (post.author === user.name || isAdmin)) && (
                  <>
                    <button
                      onClick={() => navigate(`/create-post?edit=${post.id}`)}
                      className="px-3 py-1.5 rounded-full text-sm font-semibold transition-colors flex items-center gap-1"
                      style={{ background: "rgba(255,255,255,0.15)", color: "#000" }}
                    >
                      <Pencil size={14} /> Editar
                    </button>
                    {(isAdmin || post.author === user.name) && (
                      <button
                        onClick={() => {
                          deletePost(post.id);
                          toast.success("Postagem removida");
                          navigate("/home");
                        }}
                        className="px-3 py-1.5 rounded-full text-sm font-semibold transition-colors"
                        style={{ background: "rgba(244,63,94,0.18)", color: "#fff" }}
                      >
                        Excluir
                      </button>
                    )}
                  </>
                )}
                <button
                  onClick={() => { setFollowing(!following); toast.success(following ? "Deixou de seguir" : "Seguindo!"); }}
                  className="px-4 py-1.5 rounded-full text-sm font-semibold transition-colors"
                  style={{ background: following ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.15)", color: "#000", border: "1px solid rgba(255,255,255,0.2)" }}
                >
                  {following ? "Seguindo" : "Seguir"}
                </button>
              </div>
            </div>

            <h1 className="text-xl font-black text-black dark:text-white mb-3">{post.title}</h1>
            <div className="text-black dark:text-black dark:text-white text-sm leading-relaxed mb-4 whitespace-pre-line">
              {post.content}
            </div>

            <div className="flex items-center gap-1 mb-4 flex-wrap">
              {(post.hashtags || []).map((h: string) => (
                <span key={h} className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(245,197,24,0.1)", color: "var(--eq-gold)" }}>{h}</span>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-5 text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white text-sm mb-6 pb-6 border-b border-slate-400 dark:border-black dark:border-white dark:border-black dark:border-white dark:border-black dark:border-white/10">
              <button onClick={handleLike} className={`flex items-center gap-1.5 hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors ${liked ? "text-blue-600 dark:text-blue-400" : ""}`}>
                <ThumbsUp size={16} /> {likes}
              </button>
              <span className="flex items-center gap-1.5">
                <MessageCircle size={16} /> {comments.length}
              </span>
              <button onClick={() => toast.success("Link copiado!")} className="flex items-center gap-1.5 hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors">
                <Share2 size={16} /> {post.shares}
              </button>
              <span className="flex items-center gap-1.5">
                <Eye size={16} /> {post.views}
              </span>
            </div>

            {/* Comments */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-black dark:text-black dark:text-white dark:text-black dark:text-white">Comentarios ({comments.length})</h3>
                <button className="text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors">Mais Antigos | V</button>
              </div>

              {/* Comment Input */}
              <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--eq-border)" }}>
                <textarea
                  placeholder="Escreva um comentário..."
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  className="w-full p-3 bg-transparent outline-none text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white placeholder-black dark:placeholder-white dark:placeholder-black dark:placeholder-white text-sm resize-none"
                  rows={3}
                />
                <div className="flex justify-end p-2" style={{ background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <button
                    onClick={handleComment}
                    className="px-4 py-1.5 rounded-full text-sm font-bold text-black dark:text-white"
                    style={{ background: "#2563eb" }}
                  >
                    Comentar
                  </button>
                </div>
              </div>

              {/* Comment List */}
              <div className="space-y-4">
                {comments.map(c => (
                  <div key={c.id} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                          {c.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-black dark:text-black dark:text-white dark:text-black dark:text-white">{c.author}</p>
                          <p className="text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">{c.date}</p>
                        </div>
                      </div>
                      <button className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.1)", color: "#000" }}>Seguir</button>
                    </div>
                    <p className="text-sm text-black dark:text-white leading-relaxed whitespace-pre-line">{c.content}</p>
                    <div className="flex items-center gap-1.5 mt-2 text-black dark:text-white text-xs">
                      <ThumbsUp size={12} /> {c.likes}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-black dark:text-white" style={{ background: "#2563eb" }}>1</button>
                <button onClick={() => setCurrentPage(2)} className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-900/10 transition-colors">2</button>
                <span className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white text-sm">...</span>
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-900/10 transition-colors">10</button>
                <select className="text-xs bg-transparent text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white outline-none border border-slate-400 dark:border-black dark:border-white dark:border-black dark:border-white/20 rounded px-1 py-0.5">
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="20">20</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
