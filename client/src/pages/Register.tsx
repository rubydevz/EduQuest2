import { useState } from "react";
import { Link, useLocation } from "wouter";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const [, navigate] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Preencha todos os campos");
      return;
    }
    if (password.length < 6) {
      toast.error("Senha deve ter pelo menos 6 caracteres");
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password);
      toast.success("Conta criada com sucesso! Bem-vindo ao EduQuest!");
      navigate("/home");
    } catch {
      toast.error("Erro ao criar conta");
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
              Crie sua conta grátis
            </h2>
            <p className="text-center text-black dark:text-black dark:text-white mb-6">Preencha seus dados</p>

            {/* Name */}
            <div className="mb-4">
              <div className="flex items-center gap-3 px-4 py-3 rounded-full" style={{ background: "white" }}>
                <User size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Nome Completo"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-black text-sm placeholder:text-gray-500"
                  style={{ color: "#000000", WebkitTextFillColor: "#000000" }}
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <div className="flex items-center gap-3 px-4 py-3 rounded-full" style={{ background: "white" }}>
                <Mail size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  type="email"
                  placeholder="Seu email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-black text-sm placeholder:text-gray-500"
                  style={{ color: "#000000", WebkitTextFillColor: "#000000" }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-6">
              <div className="flex items-center gap-3 px-4 py-3 rounded-full" style={{ background: "white" }}>
                <Lock size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Senha"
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

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full font-bold text-black dark:text-white btn-gradient disabled:opacity-60"
            >
              {loading ? "Criando conta..." : "Criar conta"}
            </button>

            <div className="mt-4 text-center">
              <Link href="/login" className="text-sm font-semibold" style={{ color: "var(--eq-gold)" }}>
                Já tenho conta
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
