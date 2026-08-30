import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Image, Pencil, Bookmark, Bold, Italic, Underline, List, AlignLeft, AlignCenter, AlignRight, Link as LinkIcon, Code, Eye } from "lucide-react";
import StudentNavbar from "@/components/StudentNavbar";
import { toast } from "sonner";
import { usePosts } from "@/contexts/PostsContext";

export default function CreatePost() {
  const [, navigate] = useLocation();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [preview, setPreview] = useState(false);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const { createPost } = usePosts();

  const handlePublish = () => {
    const html = editorRef.current?.innerHTML || content;
    if (!title || !html) {
      toast.error("Preencha o título e o conteúdo");
      return;
    }
    createPost({ title, content: html, discipline: subject, excerpt: (html || "").slice(0, 200), image: coverImage });
    toast.success("Post publicado com sucesso! +50 XP 🎉");
    navigate("/home");
  };

  const handleSaveDraft = () => {
    toast.info("Rascunho salvo!");
  };

  const handlePreview = () => {
    const html = editorRef.current?.innerHTML || content;
    if (!title || !html) {
      toast.error("Preencha o título e o conteúdo para visualizar");
      return;
    }
    setContent(html);
    setPreview(true);
  };

  if (preview) {
    return (
      <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
        <StudentNavbar />
        <div className="pt-16 max-w-3xl mx-auto p-4 md:p-6">
          <button onClick={() => setPreview(false)} className="flex items-center gap-2 text-black dark:text-black dark:text-white hover:text-black dark:text-white mb-4 transition-colors">
            <ArrowLeft size={20} /> Voltar ao editor
          </button>

          <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            {coverImage && <img src={coverImage} alt="Capa" className="w-full h-64 object-cover" />}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>P</div>
                <div>
                  <div className="flex items-center gap-1 text-xs text-black dark:text-black dark:text-white">
                    <span>Nome</span> <span>›</span> <span>{subject || "Disciplina"}</span> <span>›</span> <span>Postagem</span>
                  </div>
                  <p className="text-xs text-black dark:text-black dark:text-white">{new Date().toLocaleDateString("pt-BR")} {new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</p>
                </div>
              </div>
              <h1 className="text-xl font-black text-black dark:text-white mb-3">{title}</h1>
              <div className="text-black dark:text-black dark:text-white text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: content }} />
            </div>
          </div>

          <div className="flex gap-3 mt-4 justify-end">
            <button onClick={() => setPreview(false)} className="px-6 py-2.5 rounded-full font-bold text-black dark:text-white" style={{ background: "#2563eb" }}>Editar</button>
            <button onClick={handlePublish} className="px-6 py-2.5 rounded-full font-bold text-black dark:text-white btn-gradient">Publicar</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <StudentNavbar />

      <div className="pt-16 max-w-3xl mx-auto p-4 md:p-6">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-black dark:text-black dark:text-white hover:text-black dark:text-white mb-4 transition-colors">
          <ArrowLeft size={20} />
        </button>

        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          {/* Cover Image */}
          <div
            className="flex items-center justify-center gap-2 py-6 cursor-pointer hover:bg-white dark:bg-slate-900/5 transition-colors border-b border-black dark:border-white/10"
            onClick={() => {
              const url = prompt("URL da imagem de capa:");
              if (url) setCoverImage(url);
            }}
          >
            {coverImage ? (
              <img src={coverImage} alt="Capa" className="w-full h-40 object-cover" />
            ) : (
              <>
                <Image size={20} className="text-black dark:text-black dark:text-white" />
                <span className="text-black dark:text-black dark:text-white text-sm">Adicionar capa</span>
              </>
            )}
          </div>

          <div className="p-6 space-y-4">
            {/* Title */}
            <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--eq-border)" }}>
              <Pencil size={18} style={{ color: "var(--eq-gold)" }} />
              <input
                type="text"
                placeholder="Titulo do Texto"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="flex-1 bg-transparent outline-none text-black dark:text-white font-bold text-lg placeholder-black dark:placeholder-white"
              />
            </div>

            {/* Subject */}
            <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--eq-border)" }}>
              <Bookmark size={18} style={{ color: "var(--eq-orange)" }} />
              <input
                type="text"
                placeholder="Insira a materia"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder-black dark:placeholder-white"
              />
            </div>

            {/* Rich Text Toolbar */}
              <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--eq-border)" }}>
              <div className="flex items-center gap-1 p-2 flex-wrap" style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid var(--eq-border)" }}>
                <select
                  onChange={e => {
                    const v = e.target.value;
                    document.execCommand("formatBlock", false, v === "normal" ? "div" : v);
                  }}
                  className="text-xs bg-transparent text-black dark:text-black dark:text-white outline-none mr-2"
                >
                  <option value="normal">Normal</option>
                  <option value="h1">H1</option>
                  <option value="h2">H2</option>
                  <option value="h3">H3</option>
                </select>
                <span className="w-px h-4 bg-white dark:bg-slate-900/20 mx-1" />
                <button title="Negrito" onClick={() => document.execCommand("bold")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><Bold size={14} /></button>
                <button title="Itálico" onClick={() => document.execCommand("italic")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><Italic size={14} /></button>
                <button title="Sublinhado" onClick={() => document.execCommand("underline")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><Underline size={14} /></button>
                <span className="w-px h-4 bg-white dark:bg-slate-900/20 mx-1" />
                <button title="Lista" onClick={() => document.execCommand("insertUnorderedList")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><List size={14} /></button>
                <button title="Alinhar à esquerda" onClick={() => document.execCommand("justifyLeft")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><AlignLeft size={14} /></button>
                <button title="Centralizar" onClick={() => document.execCommand("justifyCenter")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><AlignCenter size={14} /></button>
                <button title="Alinhar à direita" onClick={() => document.execCommand("justifyRight")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><AlignRight size={14} /></button>
                <span className="w-px h-4 bg-white dark:bg-slate-900/20 mx-1" />
                <button title="Inserir link" onClick={() => {
                  const url = prompt("URL do link:"); if (url) document.execCommand("createLink", false, url);
                }} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><LinkIcon size={14} /></button>
                <button title="Código" onClick={() => document.execCommand("formatBlock", false, "pre")} className="p-1.5 rounded hover:bg-white dark:bg-slate-900/10 transition-colors"><Code size={14} /></button>
              </div>

              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={() => setContent(editorRef.current?.innerHTML || "")}
                className="w-full p-4 bg-transparent outline-none text-black dark:text-black dark:text-white placeholder-black dark:placeholder-white text-sm leading-relaxed min-h-[160px]"
                data-placeholder="Comece a digitar sua lição ou curiosidade...."
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4 justify-end flex-wrap">
          <button onClick={handlePreview} className="px-6 py-2.5 rounded-full font-bold text-black dark:text-white" style={{ background: "#2563eb" }}>
            Previe
          </button>
          <button onClick={handlePublish} className="px-6 py-2.5 rounded-full font-bold text-black dark:text-white btn-gradient">
            Publicar
          </button>
          <button onClick={handleSaveDraft} className="px-6 py-2.5 rounded-full font-bold text-black dark:text-white" style={{ background: "#4a5568" }}>
            Salvar Rascunho
          </button>
        </div>
      </div>
    </div>
  );
}
