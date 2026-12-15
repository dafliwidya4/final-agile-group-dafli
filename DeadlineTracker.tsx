import { useState, type FormEvent } from "react";
import { CalendarClock, Check, ClipboardList, Clock3, Plus, Sparkles } from "lucide-react";

type Priority = "Tinggi" | "Sedang" | "Rendah";
type TaskFilter = "Semua" | "Aktif" | "Selesai";

interface Task {
  id: string;
  course: string;
  title: string;
  deadline: string;
  priority: Priority;
  completed: boolean;
}

interface TaskDraft {
  course: string;
  title: string;
  deadline: string;
  priority: Priority;
}

function dateAfter(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createSampleTasks(): Task[] {
  return [
    {
      id: "sample-task-1",
      course: "Pengantar Manajemen",
      title: "Analisis SWOT perusahaan pilihan",
      deadline: dateAfter(2),
      priority: "Tinggi",
      completed: false,
    },
    {
      id: "sample-task-2",
      course: "Academic Writing",
      title: "Essay: tantangan bisnis digital",
      deadline: dateAfter(4),
      priority: "Sedang",
      completed: false,
    },
    {
      id: "sample-task-3",
      course: "Marketing Fundamentals",
      title: "Presentasi strategi pemasaran",
      deadline: dateAfter(6),
      priority: "Rendah",
      completed: true,
    },
  ];
}

function daysUntil(deadline: string) {
  const dueDate = new Date(`${deadline}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((dueDate.getTime() - today.getTime()) / 86_400_000);
}

function formatDeadline(deadline: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${deadline}T00:00:00`));
}

function priorityStyle(priority: Priority) {
  if (priority === "Tinggi") return "bg-destructive/10 text-destructive";
  if (priority === "Sedang") return "bg-brand-warning/15 text-brand-warning";
  return "bg-brand-blue-soft text-primary";
}

function countdownStyle(days: number, completed: boolean) {
  if (completed) return "bg-brand-success/10 text-brand-success";
  if (days < 0) return "bg-destructive/10 text-destructive";
  if (days <= 2) return "bg-brand-warning/15 text-brand-warning";
  return "bg-brand-blue-soft text-primary";
}

function countdownLabel(days: number, completed: boolean) {
  if (completed) return "Selesai";
  if (days < 0) return `Terlambat ${Math.abs(days)} hari`;
  if (days === 0) return "Hari ini";
  return `${days} hari lagi`;
}

interface SummaryCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  tone: string;
}

function SummaryCard({ label, value, icon, tone }: SummaryCardProps) {
  return (
    <article className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}>{icon}</div>
      <div>
        <p className="text-2xl font-bold tracking-tight text-primary">{value}</p>
        <p className="text-xs font-medium text-muted-foreground sm:text-sm">{label}</p>
      </div>
    </article>
  );
}

const filterOptions: TaskFilter[] = ["Semua", "Aktif", "Selesai"];

export function DeadlineTracker() {
  const [tasks, setTasks] = useState<Task[]>(createSampleTasks);
  const [filter, setFilter] = useState<TaskFilter>("Semua");
  const [draft, setDraft] = useState<TaskDraft>({
    course: "",
    title: "",
    deadline: "",
    priority: "Sedang",
  });

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;
  const dueSoonCount = tasks.filter((task) => !task.completed && daysUntil(task.deadline) <= 3).length;
  const visibleTasks = tasks.filter((task) => {
    if (filter === "Aktif") return !task.completed;
    if (filter === "Selesai") return task.completed;
    return true;
  });

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const course = draft.course.trim();
    const title = draft.title.trim();
    if (!course || !title || !draft.deadline) return;

    setTasks((currentTasks) => [
      {
        id: `task-${Date.now()}`,
        course,
        title,
        deadline: draft.deadline,
        priority: draft.priority,
        completed: false,
      },
      ...currentTasks,
    ]);
    setDraft({ course: "", title: "", deadline: "", priority: "Sedang" });
    setFilter("Semua");
  }

  function toggleTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">Ruang kuliah</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-primary sm:text-3xl">Deadline Tugas</h2>
          <p className="mt-1 text-sm text-muted-foreground">Pantau progres dan jangan lewatkan tenggat kuliah.</p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <CalendarClock className="size-4 text-brand-crimson" aria-hidden="true" />
          Semua tenggat dalam satu tampilan
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Ringkasan tugas">
        <SummaryCard label="Total tugas" value={tasks.length} icon={<ClipboardList className="size-5" aria-hidden="true" />} tone="bg-brand-blue-soft text-primary" />
        <SummaryCard label="Belum selesai" value={activeCount} icon={<Clock3 className="size-5" aria-hidden="true" />} tone="bg-brand-warning/15 text-brand-warning" />
        <SummaryCard label="Tugas selesai" value={completedCount} icon={<Check className="size-5" aria-hidden="true" />} tone="bg-brand-success/10 text-brand-success" />
        <SummaryCard label="Tenggat ≤ 3 hari" value={dueSoonCount} icon={<CalendarClock className="size-5" aria-hidden="true" />} tone="bg-brand-soft text-brand-crimson" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
        <section className="h-fit rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6" aria-labelledby="add-task-heading">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">Catat tugas baru</p>
              <h3 id="add-task-heading" className="mt-1 text-xl font-bold text-primary">Tambah deadline</h3>
            </div>
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-crimson">
              <Plus className="size-5" aria-hidden="true" />
            </div>
          </div>

          <form className="space-y-4" onSubmit={addTask}>
            <div className="space-y-1.5">
              <label htmlFor="task-course" className="text-sm font-semibold text-foreground">Mata Kuliah</label>
              <input
                id="task-course"
                required
                value={draft.course}
                onChange={(event) => setDraft((current) => ({ ...current, course: event.target.value }))}
                placeholder="Contoh: Pengantar Manajemen"
                className="min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-hidden transition placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="task-title" className="text-sm font-semibold text-foreground">Judul Tugas</label>
              <input
                id="task-title"
                required
                value={draft.title}
                onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
                placeholder="Apa yang perlu dikumpulkan?"
                className="min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-hidden transition placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="task-deadline" className="text-sm font-semibold text-foreground">Deadline</label>
                <input
                  id="task-deadline"
                  type="date"
                  required
                  value={draft.deadline}
                  onChange={(event) => setDraft((current) => ({ ...current, deadline: event.target.value }))}
                  className="min-h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="task-priority" className="text-sm font-semibold text-foreground">Prioritas</label>
                <select
                  id="task-priority"
                  value={draft.priority}
                  onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value as Priority }))}
                  className="min-h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="Tinggi">Tinggi</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Rendah">Rendah</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-crimson px-4 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-brand-crimson/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
            >
              <Plus className="size-4" aria-hidden="true" />
              Tambahkan Tugas
            </button>
          </form>
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-brand-blue-soft px-3.5 py-3 text-xs leading-5 text-muted-foreground">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            Tugas baru akan muncul di daftar dan masuk hitungan deadline secara otomatis.
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6" aria-labelledby="task-list-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">Daftar kuliahmu</p>
              <h3 id="task-list-heading" className="mt-1 text-xl font-bold text-primary">Tugas mendatang</h3>
            </div>
            <div className="flex w-fit items-center gap-1 rounded-xl bg-muted p-1" role="group" aria-label="Filter tugas">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                    filter === option ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {visibleTasks.length > 0 ? (
              visibleTasks.map((task) => {
                const remainingDays = daysUntil(task.deadline);
                return (
                  <article
                    key={task.id}
                    className={`rounded-2xl border border-border p-4 transition-colors ${task.completed ? "bg-muted/50" : "bg-card hover:border-primary/25"}`}
                  >
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                        aria-label={`Tandai ${task.completed ? "belum selesai" : "selesai"}: ${task.title}`}
                        className="mt-1 size-5 cursor-pointer accent-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-muted-foreground">{task.course}</p>
                            <h4 className={`mt-1 font-semibold leading-5 text-foreground ${task.completed ? "line-through decoration-muted-foreground/60" : ""}`}>
                              {task.title}
                            </h4>
                          </div>
                          <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${priorityStyle(task.priority)}`}>
                            {task.priority}
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CalendarClock className="size-3.5" aria-hidden="true" />
                            {formatDeadline(task.deadline)}
                          </p>
                          <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${countdownStyle(remainingDays, task.completed)}`}>
                            {countdownLabel(remainingDays, task.completed)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-muted/40 px-5 py-10 text-center">
                <div className="mx-auto grid size-11 place-items-center rounded-full bg-card text-muted-foreground shadow-sm">
                  <ClipboardList className="size-5" aria-hidden="true" />
                </div>
                <p className="mt-3 font-semibold text-foreground">Belum ada tugas di sini</p>
                <p className="mt-1 text-sm text-muted-foreground">Pilih filter lain atau tambahkan tugas baru.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}