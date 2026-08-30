import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { CALENDAR_EVENTS } from "@/lib/mockData";
import { toast } from "sonner";

const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const EVENT_COLORS: Record<string, string> = {
  Academico: "#2196F3",
  Avaliacao: "#F44336",
  Prazo: "#FF9800",
  Evento: "#9C27B0",
};

export default function AdminCalendar() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return CALENDAR_EVENTS.filter(e => e.date === dateStr);
  };

  const selectedEvents = selectedDate ? CALENDAR_EVENTS.filter(e => e.date === selectedDate) : [];

  return (
    <div className="flex min-h-screen" style={{ background: "var(--eq-bg)" }}>
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-black dark:text-white" style={{ fontFamily: "'Fredoka One', cursive" }}>
              Calendário <span style={{ color: "var(--eq-gold)" }}>Acadêmico</span>
            </h1>
            <p className="text-black dark:text-black dark:text-white text-sm">Eventos e prazos do semestre</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient" onClick={() => toast.info("Adicionar evento - em breve!")}>
            <Plus size={18} /> Novo Evento
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Calendar */}
          <div className="lg:col-span-2 rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors">
                <ChevronLeft size={18} className="text-black dark:text-black dark:text-white dark:text-black dark:text-white" />
              </button>
              <h2 className="font-black text-black dark:text-white text-lg">{MONTHS[month]} {year}</h2>
              <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors">
                <ChevronRight size={18} className="text-black dark:text-black dark:text-white dark:text-black dark:text-white" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {DAYS.map(d => (
                <div key={d} className="text-center text-xs font-bold text-black dark:text-black dark:text-white py-1">{d}</div>
              ))}
            </div>

            {/* Days */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }, (_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const events = getEventsForDate(day);
                const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                const isSelected = selectedDate === dateStr;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                    className="aspect-square rounded-lg flex flex-col items-center justify-center relative transition-all hover:bg-white dark:bg-slate-900/10"
                    style={{
                      background: isSelected ? "#2563eb" : isToday ? "rgba(245,197,24,0.2)" : "transparent",
                      border: isToday ? "1px solid rgba(245,197,24,0.5)" : "1px solid transparent",
                    }}
                  >
                    <span className="text-sm font-semibold" style={{ color: isSelected ? "white" : isToday ? "#f5c518" : "rgba(255,255,255,0.8)" }}>{day}</span>
                    {events.length > 0 && (
                      <div className="flex gap-0.5 mt-0.5">
                        {events.slice(0, 3).map((e, j) => (
                          <div key={j} className="w-1.5 h-1.5 rounded-full" style={{ background: EVENT_COLORS[e.type] ?? "#9C27B0" }} />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-black dark:border-white/10">
              {Object.entries(EVENT_COLORS).map(([type, color]) => (
                <div key={type} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  <span className="text-xs text-black dark:text-black dark:text-white">{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Events Panel */}
          <div className="rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <h3 className="font-bold text-black dark:text-white mb-4">
              {selectedDate ? `Eventos - ${selectedDate.split("-").reverse().join("/")}` : "Próximos Eventos"}
            </h3>
            <div className="space-y-3">
              {(selectedDate ? selectedEvents : CALENDAR_EVENTS).map(e => (
                <div key={e.id} className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${EVENT_COLORS[e.type]}33` }}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: EVENT_COLORS[e.type] }} />
                    <span className="text-xs font-bold" style={{ color: EVENT_COLORS[e.type] }}>{e.type}</span>
                  </div>
                  <p className="font-semibold text-black dark:text-white text-sm">{e.title}</p>
                  <p className="text-xs text-black dark:text-black dark:text-white mt-1">{e.description}</p>
                  <p className="text-xs text-black dark:text-black dark:text-white mt-1">{e.date.split("-").reverse().join("/")}</p>
                </div>
              ))}
              {selectedDate && selectedEvents.length === 0 && (
                <p className="text-black dark:text-black dark:text-white text-sm text-center py-4">Nenhum evento nesta data</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
