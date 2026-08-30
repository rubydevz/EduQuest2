import { Link, useLocation } from "wouter";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";

export default function PublicNavbar({ variant = "landing" }: { variant?: "landing" | "auth" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [, navigate] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isLanding = variant === "landing";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "var(--eq-bg)", borderBottom: "1px solid var(--eq-border)" }}>
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-2xl" style={{ background: "linear-gradient(135deg, #f5c518, #ff8c00)" }}>
            🦫
          </div>
          <span className="font-bold text-xl" style={{ color: "var(--eq-gold)", fontFamily: "'Fredoka One', cursive" }}>EduQuest</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white font-semibold transition-colors">Home</Link>
          <Link href="/comunidades" className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white font-semibold transition-colors">Comunidades</Link>
          {isLanding ? (
            <>
              <Link href="/login" className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white font-semibold transition-colors">Entrar</Link>
              <Link href="/register" className="px-5 py-2 rounded-full font-bold text-black dark:text-white btn-gradient">Criar Conta</Link>
            </>
          ) : variant === "auth" ? (
            <Link href="/register" className="px-5 py-2 rounded-full font-bold text-black dark:text-white btn-gradient">Criar Conta</Link>
          ) : null}
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors"
              title={theme === "dark" ? "Tema claro" : "Tema escuro"}
            >
              {theme === "dark" ? <Sun size={20} style={{ color: "var(--eq-gold)" }} /> : <Moon size={20} style={{ color: "#334155" }} />}
            </button>
          )}
        </div>

        {/* Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors"
              title={theme === "dark" ? "Tema claro" : "Tema escuro"}
            >
              {theme === "dark" ? <Sun size={20} style={{ color: "var(--eq-gold)" }} /> : <Moon size={20} style={{ color: "#334155" }} />}
            </button>
          )}
          <button
            className="text-black dark:text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3" style={{ background: "var(--eq-bg)" }}>
          <Link href="/" className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white font-semibold py-2" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/comunidades" className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white font-semibold py-2" onClick={() => setMenuOpen(false)}>Comunidades</Link>
          <Link href="/login" className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white font-semibold py-2" onClick={() => setMenuOpen(false)}>Entrar</Link>
          <Link href="/register" className="px-5 py-2 rounded-full font-bold text-black dark:text-white btn-gradient text-center" onClick={() => setMenuOpen(false)}>Criar Conta</Link>
        </div>
      )}
    </nav>
  );
}
