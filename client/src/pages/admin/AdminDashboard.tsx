import { Users, GraduationCap, BookOpen, TrendingUp, Award } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { CHART_DATA } from "@/lib/mockData";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

function StatCard({ icon: Icon, label, value, sub, color }: { icon: any; label: string; value: string; sub: string; color: string }) {
  return (
    <div className="p-5 rounded-2xl" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + "22" }}>
          <Icon size={20} style={{ color }} />
        </div>
        <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(0,200,83,0.15)", color: "var(--eq-green)" }}>+12%</span>
      </div>
      <p className="text-2xl font-black text-black dark:text-white">{value}</p>
      <p className="text-sm font-semibold text-black dark:text-black dark:text-white">{label}</p>
      <p className="text-xs text-black dark:text-black dark:text-white mt-1">{sub}</p>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Dashboard <span style={{ color: "var(--eq-gold)" }}>Administrativo</span>
          </h1>
          <p className="text-black dark:text-black dark:text-white text-sm">Visão geral da plataforma</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard icon={Users} label="Total de Alunos" value="1.247" sub="Matrículas ativas" color="#2196F3" />
          <StatCard icon={GraduationCap} label="Professores" value="48" sub="Docentes ativos" color="#9C27B0" />
          <StatCard icon={BookOpen} label="Cursos Ativos" value="12" sub="Disciplinas abertas" color="#FF9800" />
          <StatCard icon={TrendingUp} label="Média Geral" value="8.7" sub="Desempenho acadêmico" color="#00c853" />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {/* Enrollment Chart */}
          <div className="p-5 rounded-2xl" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <h3 className="font-bold text-black dark:text-white mb-4">Evolução de Matrículas</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={CHART_DATA.enrollments}>
                <defs>
                  <linearGradient id="colorAlunos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2196F3" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2196F3" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "var(--foreground)", fontSize: 12, opacity: 0.8 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--foreground)", fontSize: 12, opacity: 0.8 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)", borderRadius: "8px", color: "var(--foreground)" }} />
                <Area type="monotone" dataKey="alunos" stroke="#2196F3" strokeWidth={2} fill="url(#colorAlunos)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Pie */}
          <div className="p-5 rounded-2xl" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <h3 className="font-bold text-black dark:text-white mb-4">Desempenho dos Alunos</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={CHART_DATA.performance} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, value }) => `${value}%`} labelLine={false}>
                  {CHART_DATA.performance.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)", borderRadius: "8px", color: "var(--foreground)" }} />
                <Legend wrapperStyle={{ color: "var(--foreground)", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course Students Bar */}
        <div className="p-5 rounded-2xl mb-4" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          <h3 className="font-bold text-black dark:text-white mb-4">Alunos por Curso</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={CHART_DATA.courseStudents}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="course" tick={{ fill: "var(--foreground)", fontSize: 12, opacity: 0.8 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--foreground)", fontSize: 12, opacity: 0.8 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)", borderRadius: "8px", color: "var(--foreground)" }} />
              <Bar dataKey="students" fill="#2196F3" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="p-5 rounded-2xl" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
          <h3 className="font-bold text-black dark:text-white mb-4">Atividade Recente</h3>
          <div className="space-y-3">
            {[
              { icon: "👤", text: "Ana Silva se matriculou em Engenharia Civil", time: "2h atrás" },
              { icon: "📝", text: "Prof. Roberto publicou nova avaliação de Cálculo I", time: "4h atrás" },
              { icon: "🏆", text: "Rafael Lima alcançou nota máxima em Algoritmos", time: "6h atrás" },
              { icon: "📅", text: "Semana de Engenharia agendada para 20/05", time: "1d atrás" },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-black dark:border-white/5 last:border-0">
                <span className="text-xl">{a.icon}</span>
                <p className="flex-1 text-sm text-black dark:text-black dark:text-white">{a.text}</p>
                <span className="text-xs text-black dark:text-black dark:text-white whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
