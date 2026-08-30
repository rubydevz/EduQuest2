import { useEffect, useState } from "react";
import { Save, School, Bell, Shield, Palette } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { toast } from "sonner";
import { useTheme } from "@/contexts/ThemeContext";

export default function AdminSettings() {
  const { theme, toggleTheme } = useTheme();
  const [schoolName, setSchoolName] = useState("EduQuest Academy");
  const [email, setEmail] = useState("admin@eduquest.com");
  const [notifications, setNotifications] = useState({ email: true, push: true, weekly: false });
  const [activeSection, setActiveSection] = useState("Escola");
  const [accentColor, setAccentColor] = useState("#2563eb");

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--eq-gold", accentColor);
    root.style.setProperty("--eq-orange", accentColor);
    root.style.setProperty("--eq-pink", accentColor);
    root.style.setProperty("--eq-green", accentColor);
  }, [accentColor]);

  const sections = [
    { name: "Escola", icon: School },
    { name: "Notificações", icon: Bell },
    { name: "Segurança", icon: Shield },
    { name: "Aparência", icon: Palette },
  ];

  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
            <span style={{ color: "var(--eq-gold)" }}>Configurações</span>
          </h1>
          <p className="text-black dark:text-black dark:text-white text-sm">Gerencie as configurações da plataforma</p>
        </div>

        <div className="flex gap-4">
          <div className="w-48 flex-shrink-0">
            <div className="rounded-2xl overflow-hidden" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
              {sections.map(s => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.name}
                    onClick={() => setActiveSection(s.name)}
                    className={`flex items-center gap-3 px-4 py-3 w-full text-left text-sm font-semibold transition-colors ${activeSection === s.name ? "text-white" : "text-slate-700 dark:text-slate-100 hover:text-slate-900 dark:hover:text-white"}`}
                    style={activeSection === s.name ? { background: "#2563eb" } : {}}
                  >
                    <Icon size={16} /> {s.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 rounded-2xl p-6" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            {activeSection === "Escola" && (
              <div className="space-y-4">
                <h2 className="font-bold text-black dark:text-white text-lg mb-4">Informações da Escola</h2>
                {[
                  { label: "Nome da Instituição", value: schoolName, onChange: setSchoolName },
                  { label: "Email de Contato", value: email, onChange: setEmail },
                ].map(f => (
                  <div key={f.label}>
                    <label className="text-sm font-semibold mb-1 block" style={{ color: "var(--foreground)" }}>{f.label}</label>
                    <input
                      type="text"
                      value={f.value}
                      onChange={e => f.onChange(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-black dark:text-white outline-none text-sm"
                      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }}
                    />
                  </div>
                ))}
                <div>
                  <label className="text-sm font-semibold mb-1 block" style={{ color: "var(--foreground)" }}>Ano Letivo</label>
                  <select className="w-full px-4 py-3 rounded-xl text-black dark:text-white outline-none text-sm" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }}>
                    <option>2026</option>
                    <option>2025</option>
                  </select>
                </div>
                <button onClick={() => toast.success("Configurações salvas!")} className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient">
                  <Save size={16} /> Salvar Alterações
                </button>
              </div>
            )}

            {activeSection === "Notificações" && (
              <div className="space-y-4">
                <h2 className="font-bold text-black dark:text-white text-lg mb-4">Preferências de Notificação</h2>
                {[
                  { key: "email", label: "Notificações por Email", desc: "Receba atualizações no seu email" },
                  { key: "push", label: "Notificações Push", desc: "Alertas em tempo real no navegador" },
                  { key: "weekly", label: "Relatório Semanal", desc: "Resumo semanal de atividades" },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>{n.label}</p>
                      <p className="text-xs" style={{ color: "var(--foreground)" }}>{n.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key as keyof typeof prev] }))}
                      className="w-12 h-6 rounded-full transition-all relative"
                      style={{ background: notifications[n.key as keyof typeof notifications] ? "#00c853" : "rgba(255,255,255,0.2)" }}
                    >
                      <div className="w-5 h-5 rounded-full bg-white dark:bg-slate-900 absolute top-0.5 transition-all" style={{ left: notifications[n.key as keyof typeof notifications] ? "calc(100% - 22px)" : "2px" }} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeSection === "Segurança" && (
              <div className="space-y-4">
                <h2 className="font-bold text-black dark:text-white text-lg mb-4">Segurança da Conta</h2>
                {["Senha Atual", "Nova Senha", "Confirmar Nova Senha"].map(f => (
                  <div key={f}>
                    <label className="text-sm font-semibold mb-1 block" style={{ color: "var(--foreground)" }}>{f}</label>
                    <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl text-black dark:text-white outline-none text-sm" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                  </div>
                ))}
                <button onClick={() => toast.success("Senha alterada com sucesso!")} className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-black dark:text-white" style={{ background: "#2563eb" }}>
                  <Shield size={16} /> Alterar Senha
                </button>
              </div>
            )}

            {activeSection === "Aparência" && (
              <div className="space-y-4">
                <h2 className="font-bold text-black dark:text-white text-lg mb-4">Personalização Visual</h2>
                <div>
                  <label className="text-sm font-semibold mb-3 block" style={{ color: "var(--foreground)" }}>Cor Principal</label>
                  <div className="flex gap-3 flex-wrap">
                    {["#2563eb", "#f5c518", "#00c853", "#ff4b8b", "#9C27B0", "#FF9800"].map(c => (
                      <button key={c} className="w-10 h-10 rounded-full border-2 border-black dark:border-white/30 hover:scale-110 transition-transform" style={{ background: c }} onClick={() => { setAccentColor(c); toast.success(`Cor ${c} aplicada!`); }} />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1 block" style={{ color: "var(--foreground)" }}>Tema</label>
                  <div className="flex gap-3">
                    {[
                      { name: "Escuro", value: "dark" },
                      { name: "Claro", value: "light" },
                    ].map(item => (
                      <button
                        key={item.value}
                        className="px-4 py-2 rounded-xl text-sm font-semibold text-black dark:text-white"
                        style={{ background: theme === item.value ? "#2563eb" : "rgba(255,255,255,0.1)" }}
                        onClick={() => {
                          if (toggleTheme && theme !== item.value) toggleTheme();
                          toast.success(`Tema ${item.name} ativado`);
                        }}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
