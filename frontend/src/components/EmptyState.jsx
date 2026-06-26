import { ClipboardList } from "lucide-react";

export default function EmptyState({ onCreate }) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-mint/15 text-mint">
        <ClipboardList size={28} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-zinc-950 dark:text-white">No Tasks Yet</h3>
      <p className="mt-1 max-w-sm text-sm text-zinc-600 dark:text-zinc-300">
        Create your first task and it will appear here.
      </p>
      <button className="btn-primary mt-5" onClick={onCreate}>
        Create Task
      </button>
    </div>
  );
}
