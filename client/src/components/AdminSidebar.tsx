import React, { JSX } from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, GraduationCap, BookOpen, Star, Calendar, Settings, LogOut, Home } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { path: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/students", label: "Alunos", icon: Users },
  { path: "/admin/teachers", label: "Professores", icon: GraduationCap },
  { path: "/admin/courses", label: "Cursos", icon: BookOpen },
  { path: "/admin/grades", label: "Notas", icon: Star },
  { path: "/admin/calendar", label: "Calendário", icon: Calendar },
  { path: "/admin/settings", label: "Configurações", icon: Settings },
];

export default function AdminSidebar() {
  const [location] = useLocation();
  const { logout } = useAuth();

  return (
    <aside className="admin-sidebar flex flex-col" style={{ background: "#1a1f2e", width: "220px", minWidth: "220px" }}>
      {/* Logo */}
      <div className="p-5 border-b border-black dark:border-white/10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">🦫</span>
          <span className="font-bold text-lg" style={{ color: "var(--eq-gold)", fontFamily: "'Fredoka One', cursive" }}>EduQuest</span>
        </div>
        <p className="text-xs text-black dark:text-black dark:text-white ml-8">Gestão Educacional</p>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = location === item.path || (item.path !== "/admin" && location.startsWith(item.path));
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all font-semibold text-sm ${
                isActive
                  ? "text-black dark:text-white"
                  : "text-black dark:text-black dark:text-white hover:text-black dark:text-white hover:bg-white dark:bg-slate-900/5"
              }`}
              style={isActive ? { background: "#2563eb", color: "#000" } : {}}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Return to Site */}
      <div className="p-3 border-t border-black dark:border-white/10">
        <Link
          href="/home"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-black dark:text-white hover:text-black dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all font-semibold text-sm w-full"
        >
          <Home size={18} />
          Voltar ao Site
        </Link>
      </div>

      {/* Logout */}
      <div className="p-3 border-t border-black dark:border-white/10">
        <button
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-white dark:bg-slate-900/5 transition-all font-semibold text-sm w-full"
          onClick={() => { logout(); window.location.href = "/"; }}
        >
          <LogOut size={18} />
          Sair
        </button>
      </div>
    </aside>
  );
}
