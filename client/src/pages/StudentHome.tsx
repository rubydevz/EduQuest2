import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ThumbsUp, MessageCircle, Share2, Eye, PenSquare, Filter } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import StudentSidebar from "@/components/StudentSidebar";
import { usePosts } from "@/contexts/PostsContext";
import { toast } from "sonner";

const stripHtml = (value: string) =>
  (value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function PostCard({ post, onOpen }: { post: any; onOpen: (id: string) => void }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const excerptText = stripHtml(post.excerpt || post.content || "");

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer hover:scale-[1.01] transition-transform"
      style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}
      onClick={() => onOpen(post.id)}
    >
      {post.image && (
        <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        {/* Author breadcrumb */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
            {post.author.charAt(0)}
          </div>
          <div className="flex items-center gap-1 text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">
            <span>{post.author}</span>
            <span>›</span>
            <span>{post.discipline}</span>
            <span>›</span>
            <span>Postagem</span>
          </div>
          <span className="ml-auto text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">{post.date}</span>
        </div>

        <h3 className="font-bold text-black dark:text-black dark:text-white dark:text-black dark:text-white text-sm mb-2 line-clamp-2">{post.title}</h3>
        <p className="text-black dark:text-black dark:text-white text-xs mb-3 line-clamp-3">
          {excerptText.slice(0, 180)}{excerptText.length > 180 ? "..." : ""}{" "}
          <span className="font-semibold" style={{ color: "var(--eq-gold)" }}>Ver mais</span>
        </p>

        <div className="flex items-center gap-1 mb-3 flex-wrap">
          {(post.hashtags || []).map((h: string) => (
            <span key={h} className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(245,197,24,0.1)", color: "var(--eq-gold)" }}>{h}</span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white text-xs">
          <button className={`flex items-center gap-1 hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors ${liked ? "text-blue-600 dark:text-blue-400" : ""}`} onClick={handleLike}>
            <ThumbsUp size={14} /> {likes}
          </button>
          <button className="flex items-center gap-1 hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors">
            <MessageCircle size={14} /> {post.comments}
          </button>
          <button className="flex items-center gap-1 hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors" onClick={e => { e.stopPropagation(); toast.success("Link copiado!"); }}>
            <Share2 size={14} /> {post.shares}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function StudentHome() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("FEED");
  const [, navigate] = useLocation();
  const { posts } = usePosts();

  const tabs = ["FEED", "ATIVIDADES", "MISSÕES", "TODOS"];

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="flex pt-16">
        <StudentSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 min-w-0">
          {/* Tabs */}
          <div className="flex gap-6 mb-6 border-b border-black dark:border-white/10 pb-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-bold text-sm pb-2 transition-colors relative ${
                  activeTab === tab ? "text-black dark:text-black dark:text-white dark:text-black dark:text-white" : "text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-black dark:text-white"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: "linear-gradient(90deg, #ff8c00, #ff4b8b)" }} />
                )}
              </button>
            ))}
          </div>

          {/* Posts */}
          <div className="space-y-4 max-w-2xl">
            {(posts || []).map(post => (
              <PostCard key={post.id} post={post} onOpen={(id) => navigate(`/post/${id}`)} />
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
