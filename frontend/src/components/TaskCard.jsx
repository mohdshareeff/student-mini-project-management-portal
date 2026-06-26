import { Edit3, Trash2 } from "lucide-react";

const statusClasses = {
  Pending: "bg-amber/20 text-yellow-700 dark:text-yellow-300",
  "In Progress": "bg-coral/15 text-coral",
  Completed: "bg-mint/15 text-mint",
};

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="rounded-lg bg-white p-5 shadow-soft transition hover:-translate-y-0.5 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[task.status]}`}>
            {task.status}
          </span>
          <h3 className="mt-4 text-lg font-semibold text-zinc-950 dark:text-white">{task.title}</h3>
        </div>
        <div className="flex shrink-0 gap-1">
          <button className="icon-btn" onClick={() => onEdit(task)} aria-label="Edit task" title="Edit task">
            <Edit3 size={17} />
          </button>
          <button className="icon-btn danger" onClick={() => onDelete(task)} aria-label="Delete task" title="Delete task">
            <Trash2 size={17} />
          </button>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{task.description}</p>
      <p className="mt-4 text-xs text-zinc-400">
        Created {new Date(task.createdAt).toLocaleDateString()}
      </p>
    </article>
  );
}
