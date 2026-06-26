import { CheckCircle2, CircleDashed, ListTodo, Timer } from "lucide-react";

const cards = [
  { label: "Total", key: "total", status: "All", icon: ListTodo, color: "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" },
  { label: "Pending", key: "pending", status: "Pending", icon: CircleDashed, color: "bg-amber/20 text-amber" },
  { label: "In Progress", key: "inProgress", status: "In Progress", icon: Timer, color: "bg-coral/15 text-coral" },
  { label: "Completed", key: "completed", status: "Completed", icon: CheckCircle2, color: "bg-mint/15 text-mint" },
];

export default function StatsCards({ stats, activeStatus, onSelectStatus }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const isActive = activeStatus === card.status;
        return (
          <button
            key={card.key}
            className={`rounded-lg bg-white p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:ring-2 hover:ring-coral/40 dark:bg-zinc-900 ${
              isActive ? "ring-2 ring-coral" : ""
            }`}
            onClick={() => onSelectStatus(card.status)}
            type="button"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{card.label}</p>
                <p className="mt-2 text-3xl font-bold text-zinc-950 dark:text-white">
                  {stats?.[card.key] ?? 0}
                </p>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${card.color}`}>
                <Icon size={22} />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
