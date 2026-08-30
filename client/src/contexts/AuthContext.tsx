import React, { createContext, useContext, useState } from "react";

export type UserRole = "student" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  xp: number;
  maxXp: number;
  coins: number;
  hearts: number;
  cef: number;
  following: number;
  followers: number;
  bio: string;
  avatar?: string;
  coverImage?: string;
  followingList?: Array<{ id: string; name: string; role: string; avatar?: string }>;
  followersList?: Array<{ id: string; name: string; role: string; avatar?: string }>;
  inventory?: Array<{ id: string; name: string; description: string; emoji: string; quantity: number }>;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginAsAdmin: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  editProfile?: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_STUDENT: User = {
  id: "1",
  name: "João Silva",
  email: "aluno@eduquest.com",
  role: "student",
  xp: 1000,
  maxXp: 1000,
  coins: 100,
  hearts: 5,
  cef: 450,
  following: 10,
  followers: 15,
  bio: "Sou uma pessoa que gosta de tudo e mais um pouco, mas meus favoritos são jogos, series e pizza.",
  coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  followingList: [
    { id: "f1", name: "Maria Santos", role: "Estudante" },
    { id: "f2", name: "Pedro Costa", role: "Estudante" },
    { id: "f3", name: "Prof. Naldo", role: "Professor" },
  ],
  followersList: [
    { id: "g1", name: "Ana Oliveira", role: "Estudante" },
    { id: "g2", name: "Lucas Mendes", role: "Estudante" },
    { id: "g3", name: "Prof. Carla", role: "Professora" },
  ],
  inventory: [
    { id: "netflix", name: "Netflix Premium", description: "3 meses", emoji: "🎬", quantity: 1 },
    { id: "capivara1", name: "Capivara Feliz", description: "Figurinha", emoji: "🦫", quantity: 3 },
  ],
};

const DEMO_ADMIN: User = {
  id: "2",
  name: "Administrador",
  email: "admin@escola.com",
  role: "admin",
  xp: 0,
  maxXp: 1000,
  coins: 0,
  hearts: 0,
  cef: 0,
  following: 0,
  followers: 0,
  bio: "",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = sessionStorage.getItem("eduquest_user");
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Demo login - any password works
    const u = { ...DEMO_STUDENT, email };
    setUser(u);
    sessionStorage.setItem("eduquest_user", JSON.stringify(u));
    return true;
  };

  const loginAsAdmin = async (email: string, _password: string): Promise<boolean> => {
    const u = { ...DEMO_ADMIN, email };
    setUser(u);
    sessionStorage.setItem("eduquest_user", JSON.stringify(u));
    return true;
  };

  const register = async (name: string, email: string, _password: string): Promise<boolean> => {
    const u = { ...DEMO_STUDENT, name, email };
    setUser(u);
    sessionStorage.setItem("eduquest_user", JSON.stringify(u));
    return true;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("eduquest_user");
  };

  const editProfile = (updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      try { sessionStorage.setItem("eduquest_user", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, loginAsAdmin, register, logout, editProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
