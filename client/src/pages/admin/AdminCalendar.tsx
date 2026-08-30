import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Save, X } from "lucide-react";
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

type EventForm = {
  title: string;
  type: keyof typeof EVENT_COLORS;
  date: string;
  description: string;
};

const emptyEventForm = (): EventForm => ({
  title: "",
  type: "Academico",
  date: new Date().toISOString().slice(0, 10),
  description: "",
});

export default function AdminCalendar() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [events, setEvents] = useState(CALENDAR_EVENTS);
  const [showEventModal, setShowEventModal] = useState(false);
  const [eventForm, setEventForm] = useState<EventForm>(emptyEventForm());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter(e => e.date === dateStr);
  };

  const selectedEvents = selectedDate ? events.filter(e => e.date === selectedDate) : [];

  const handleSaveEvent = () => {
    if (!eventForm.title.trim() || !eventForm.date) {
      toast.error("Preencha o título e a data do evento.");
      return;
    }

    setEvents(prev => [{
      id: String(Date.now()),
      title: eventForm.title.trim(),
      type: eventForm.type,
      date: eventForm.date,
      description: eventForm.description.trim() || "Evento administrativo",
    }, ...prev]);

    setSelectedDate(eventForm.date);
    setEventForm(emptyEventForm());
    setShowEventModal(false);
    toast.success("Evento criado");
  };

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
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-black dark:text-white btn-gradient" onClick={() => setShowEventModal(true)}>
            <Plus size={18} /> Novo Evento
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <div className="flex items-center justify-between mb-4">
              <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors">
                <ChevronLeft size={18} className="text-black dark:text-black dark:text-white" />
              </button>
              <h2 className="font-black text-black dark:text-white text-lg">{MONTHS[month]} {year}</h2>
              <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10 transition-colors">
                <ChevronRight size={18} className="text-black dark:text-black dark:text-white" />
              </button>
            </div>

            <div className="grid grid-cols-7 mb-2">
              {DAYS.map(d => (
                <div key={d} className="text-center text-xs font-bold py-1" style={{ color: "var(--foreground)" }}>{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }, (_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const dayEvents = getEventsForDate(day);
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
                    <span className="text-sm font-semibold" style={{ color: isSelected ? "white" : isToday ? "#f5c518" : "var(--foreground)" }}>{day}</span>
                    {dayEvents.length > 0 && (
                      <div className="flex gap-0.5 mt-0.5">
                        {dayEvents.slice(0, 3).map((e, j) => (
                          <div key={j} className="w-1.5 h-1.5 rounded-full" style={{ background: EVENT_COLORS[e.type] ?? "#9C27B0" }} />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-black dark:border-white/10">
              {Object.entries(EVENT_COLORS).map(([type, color]) => (
                <div key={type} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  <span className="text-xs" style={{ color: "var(--foreground)" }}>{type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }}>
            <h3 className="font-bold text-black dark:text-white mb-4">
              {selectedDate ? `Eventos - ${selectedDate.split("-").reverse().join("/")}` : "Próximos Eventos"}
            </h3>
            <div className="space-y-3">
              {(selectedDate ? selectedEvents : events).map(e => (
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

        {showEventModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setShowEventModal(false)}>
            <div className="w-full max-w-lg rounded-2xl p-5" style={{ background: "var(--eq-card)", border: "1px solid var(--eq-border)" }} onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-xl text-black dark:text-white">Novo evento</h3>
                <button onClick={() => setShowEventModal(false)} className="p-2 rounded-lg hover:bg-white dark:bg-slate-900/10"><X size={16} className="text-black dark:text-white" /></button>
              </div>

              <div className="space-y-3">
                <input value={eventForm.title} onChange={e => setEventForm({ ...eventForm, title: e.target.value })} placeholder="Título" className="w-full px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <select value={eventForm.type} onChange={e => setEventForm({ ...eventForm, type: e.target.value as keyof typeof EVENT_COLORS })} className="w-full px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }}>
                  {Object.keys(EVENT_COLORS).map(type => <option key={type} value={type}>{type}</option>)}
                </select>
                <input type="date" value={eventForm.date} onChange={e => setEventForm({ ...eventForm, date: e.target.value })} className="w-full px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
                <textarea value={eventForm.description} onChange={e => setEventForm({ ...eventForm, description: e.target.value })} rows={4} placeholder="Descrição" className="w-full px-3 py-2 rounded-xl text-sm text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--eq-border)" }} />
              </div>

              <div className="flex justify-end gap-2 mt-5">
                <button onClick={() => setShowEventModal(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-black dark:text-white" style={{ background: "rgba(255,255,255,0.08)" }}>Cancelar</button>
                <button onClick={handleSaveEvent} className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-black dark:text-white btn-gradient">
                  <Save size={16} /> Salvar
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
