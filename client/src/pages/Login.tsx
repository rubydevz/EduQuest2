import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, loginAsAdmin } = useAuth();
  const [, navigate] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Preencha todos os campos");
      return;
    }
    setLoading(true);
    try {
      // Admin login detection
      if (email.includes("admin")) {
        await loginAsAdmin(email, password);
        navigate("/admin");
      } else {
        await login(email, password);
        navigate("/home");
      }
      toast.success("Login realizado com sucesso!");
    } catch {
      toast.error("Erro ao fazer login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(135deg, var(--eq-bg) 0%, #1a2535 50%, #162030 100%)" }}>
      <PublicNavbar variant="auth" />

      <main className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="rounded-2xl p-8" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <h2 className="text-2xl font-black text-center mb-1" style={{ color: "var(--eq-gold)", fontFamily: "'Fredoka One', cursive" }}>
              Já tem cadastro?
            </h2>
            <p className="text-center text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white mb-6">Faça seu login</p>

            {/* Email */}
            <div className="mb-4">
              <div className="flex items-center gap-3 px-4 py-3 rounded-full" style={{ background: "white" }}>
                <Mail size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  type="email"
                  placeholder="Endereço de e-mail"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-black text-sm placeholder:text-gray-500"
                  style={{ color: "#000000", WebkitTextFillColor: "#000000" }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <div className="flex items-center gap-3 px-4 py-3 rounded-full" style={{ background: "white" }}>
                <Lock size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="senha"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-black text-sm placeholder:text-gray-500"
                  style={{ color: "#000000", WebkitTextFillColor: "#000000" }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} className="text-gray-400" /> : <Eye size={16} className="text-gray-400" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2 mb-6">
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
                className="w-4 h-4 rounded"
                style={{ accentColor: "#2196F3" }}
              />
              <label htmlFor="remember" className="text-sm text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">Lembre de mim</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full font-bold text-black dark:text-white btn-gradient disabled:opacity-60"
            >
              {loading ? "Entrando..." : "Login"}
            </button>

            <p className="text-center mt-4 text-sm text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-black dark:text-white cursor-pointer transition-colors">
              Esqueci minha senha
            </p>

            <div className="mt-4 pt-4 border-t border-slate-400 dark:border-black dark:border-white dark:border-black dark:border-white dark:border-black dark:border-white/10 text-center">
              <p className="text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white mb-2">Acesso admin: use email com "admin"</p>
              <Link href="/register" className="text-sm font-semibold" style={{ color: "var(--eq-gold)" }}>
                Não tem conta? Criar conta grátis
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
