import { Link } from "wouter";
import PublicNavbar from "@/components/PublicNavbar";

export default function Landing() {
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, var(--eq-bg) 0%, var(--eq-bg) 50%, var(--eq-bg) 100%)" }}>
      <PublicNavbar variant="landing" />

      {/* Hero Section */}
      <main className="flex items-center justify-center min-h-screen px-4 pt-16">
        <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center gap-8">
          {/* Left: Content Card */}
          <div className="flex-1 relative">
            {/* Mascot */}
            <div className="absolute -top-16 -left-4 z-10 hidden md:block">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4" style={{ borderColor: "var(--eq-gold)", background: "linear-gradient(135deg, #87CEEB, #4a90d9)" }}>
                <div className="w-full h-full flex items-center justify-center text-6xl">🦫</div>
              </div>
            </div>

            <div className="rounded-2xl p-8 md:p-10 md:pl-20" style={{ background: "rgba(var(--eq-card-rgb),0.95)", border: "1px solid var(--eq-border)", backdropFilter: "blur(10px)" }}>
              <h1 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-4 leading-tight" style={{ fontFamily: "'Fredoka One', cursive" }}>
                Bem-vindo ao <span style={{ color: "var(--eq-gold)" }}>EduQuest!</span>
              </h1>
              <p className="text-black dark:text-black dark:text-white text-lg mb-8 leading-relaxed">
                Transforme seus estudos em uma verdadeira jornada de aventuras. Aqui, cada conquista vira XP, cada desafio desbloqueia novos níveis e aprender se torna tão divertido quanto jogar.
              </p>
              <Link href="/register" className="inline-block btn-gradient px-10 py-4 text-lg font-black tracking-wide rounded-full">
                MATRICULE-SE JÁ
              </Link>
            </div>
          </div>

          {/* Right: Floating books illustration */}
          <div className="hidden lg:flex flex-col items-center gap-4 text-8xl">
            <div className="animate-bounce" style={{ animationDelay: "0s", animationDuration: "2s" }}>📚</div>
            <div className="flex gap-4">
              <div className="animate-bounce" style={{ animationDelay: "0.3s", animationDuration: "2.5s" }}>📖</div>
              <div className="animate-bounce" style={{ animationDelay: "0.6s", animationDuration: "2s" }}>🎓</div>
            </div>
            <div className="flex gap-6">
              <div className="animate-bounce" style={{ animationDelay: "0.9s", animationDuration: "3s" }}>✏️</div>
              <div className="animate-bounce" style={{ animationDelay: "0.2s", animationDuration: "2.2s" }}>🏆</div>
              <div className="animate-bounce" style={{ animationDelay: "0.5s", animationDuration: "2.8s" }}>⭐</div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center text-black dark:text-white mb-12" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Por que o <span style={{ color: "var(--eq-gold)" }}>EduQuest</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "🎮", title: "Gamificação Total", desc: "Ganhe XP, suba de nível e desbloqueie conquistas enquanto aprende." },
              { icon: "🏆", title: "Ranking Global", desc: "Compita com outros alunos e mostre que você é o melhor da turma." },
              { icon: "🎁", title: "Loja de Recompensas", desc: "Troque suas moedas por prêmios reais como Netflix, Spotify e mais!" },
              { icon: "📚", title: "Conteúdo Rico", desc: "Aulas, exercícios, jogos e vídeos em um só lugar." },
              { icon: "👥", title: "Comunidade Ativa", desc: "Compartilhe conhecimento e aprenda com outros estudantes." },
              { icon: "📊", title: "Acompanhe seu Progresso", desc: "Veja seu desempenho em tempo real com relatórios detalhados." },
            ].map((f, i) => (
              <div key={i} className="p-6 rounded-2xl text-center hover:scale-105 transition-transform" style={{ background: "rgba(var(--eq-card-rgb),0.8)", border: "1px solid var(--eq-border)" }}>
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-black dark:text-white text-lg mb-2">{f.title}</h3>
                <p className="text-black dark:text-black dark:text-white text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto rounded-2xl p-10" style={{ background: "rgba(var(--eq-card-rgb),0.9)", border: "1px solid rgba(245,197,24,0.3)" }}>
          <h2 className="text-3xl font-black text-black dark:text-white mb-4" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Pronto para começar sua <span style={{ color: "var(--eq-gold)" }}>aventura</span>?
          </h2>
          <p className="text-black dark:text-black dark:text-white mb-6">Junte-se a mais de 1.247 alunos que já estão aprendendo de forma divertida!</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register" className="btn-gradient px-8 py-3 rounded-full font-bold text-black dark:text-white">Criar Conta Grátis</Link>
            <Link href="/login" className="px-8 py-3 rounded-full font-bold border-2 text-black dark:text-white hover:bg-white dark:bg-slate-900/10 transition-colors" style={{ borderColor: "rgba(255,255,255,0.3)" }}>Já tenho conta</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
