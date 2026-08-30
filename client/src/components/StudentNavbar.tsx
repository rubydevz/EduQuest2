import { Link, useLocation } from "wouter";
import { Bell, ChevronDown, ChevronUp, Search, LogOut, User, ShoppingBag, Trophy, Settings, Moon, Sun } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

export default function StudentNavbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const [, navigate] = useLocation();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "var(--eq-bg)", borderBottom: "1px solid var(--eq-border)", height: "64px" }}>
      <div className="flex items-center justify-between px-4 md:px-6 h-full">
        {/* Logo */}
        <Link href="/home" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: "linear-gradient(135deg, #f5c518, #ff8c00)" }}>
            🦫
          </div>
          <span className="font-bold text-lg hidden sm:block" style={{ color: "var(--eq-gold)", fontFamily: "'Fredoka One', cursive" }}>EduQuest</span>
        </Link>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/home" className="font-semibold text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors">Home</Link>
          <Link href="/disciplines" className="font-semibold text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors">Disciplinas</Link>
          <Link href="/feed" className="font-semibold text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors">Feed</Link>
          <Link href="/search" className="font-semibold text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white transition-colors">Pesquisar</Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Theme Toggle */}
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-full hover:bg-white dark:bg-slate-900/10 transition-colors"
              title={theme === "dark" ? "Tema claro" : "Tema escuro"}
            >
              {theme === "dark" ? <Sun size={20} style={{ color: "var(--eq-gold)" }} /> : <Moon size={20} style={{ color: "#334155" }} />}
            </button>
          )}

          {/* Notifications */}
          <button
            className="relative p-1.5 rounded-full hover:bg-white dark:bg-slate-900/10 transition-colors"
            onClick={() => setNotifOpen(!notifOpen)}
          >
            <Bell size={20} className="text-black dark:text-black dark:text-white dark:text-black dark:text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold text-black" style={{ background: "var(--eq-gold)" }}>3</span>
          </button>

          {/* Coins */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: "rgba(245,197,24,0.15)" }}>
            <span className="text-base">🪙</span>
            <span className="font-bold text-sm" style={{ color: "var(--eq-gold)" }}>{user?.coins ?? 100}</span>
          </div>

          {/* Hearts */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: "rgba(255,75,139,0.15)" }}>
            <span className="text-base">❤️</span>
            <span className="font-bold text-sm" style={{ color: "var(--eq-pink)" }}>{user?.hearts ?? 5}</span>
          </div>

          {/* Avatar Dropdown */}
          <div className="relative" ref={dropRef}>
            <button
              className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-black dark:text-white" style={{ background: "linear-gradient(135deg, #ff8c00, #ff4b8b)" }}>
                {user?.name?.charAt(0) ?? "A"}
              </div>
              {dropdownOpen ? <ChevronUp size={16} className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white" /> : <ChevronDown size={16} className="text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white" />}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-12 w-52 rounded-xl shadow-2xl py-2 z-50" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
                <div className="px-4 py-2 border-b border-slate-400 dark:border-black dark:border-white dark:border-black dark:border-white dark:border-black dark:border-white/10 mb-1">
                  <p className="font-bold text-black dark:text-black dark:text-white dark:text-black dark:text-white text-sm">{user?.name}</p>
                  <p className="text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white">{user?.email}</p>
                </div>
                <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-900/5 transition-colors text-sm" onClick={() => setDropdownOpen(false)}>
                  <User size={16} /> Meu Perfil
                </Link>
                <Link href="/shop" className="flex items-center gap-3 px-4 py-2.5 text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-900/5 transition-colors text-sm" onClick={() => setDropdownOpen(false)}>
                  <ShoppingBag size={16} /> Loja de recompensas
                </Link>
                <Link href="/ranking" className="flex items-center gap-3 px-4 py-2.5 text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white hover:text-black dark:text-black dark:text-white dark:hover:text-black dark:text-white hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-900/5 transition-colors text-sm" onClick={() => setDropdownOpen(false)}>
                  <Trophy size={16} /> Ranking
                </Link>
                <div className="border-t border-slate-400 dark:border-black dark:border-white dark:border-black dark:border-white dark:border-black dark:border-white/10 mt-1">
                  <button
                    className="flex items-center gap-3 px-4 py-2.5 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-900/5 transition-colors text-sm w-full"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} /> Sair
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Notification panel */}
      {notifOpen && (
        <div className="absolute right-4 top-16 w-80 rounded-xl shadow-2xl py-2 z-50" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          <div className="px-4 py-2 border-b border-slate-400 dark:border-black dark:border-white dark:border-black dark:border-white dark:border-black dark:border-white/10">
            <p className="font-bold text-black dark:text-black dark:text-white dark:text-black dark:text-white">Notificações</p>
          </div>
          {[
            { icon: "🏆", text: "Você ganhou a conquista 'Veloz'!", time: "2h atrás" },
            { icon: "📚", text: "Nova atividade em Matemática", time: "5h atrás" },
            { icon: "💬", text: "Prof. Naldo comentou no seu post", time: "1d atrás" },
          ].map((n, i) => (
            <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-white dark:bg-slate-900/5 transition-colors">
              <span className="text-xl">{n.icon}</span>
              <div>
                <p className="text-sm text-black dark:text-black dark:text-white dark:text-black dark:text-white/90">{n.text}</p>
                <p className="text-xs text-black dark:text-black dark:text-white dark:text-black dark:text-black dark:text-white mt-0.5">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
