export default function LoadingScreen() {
  return (
    <div className="grid min-h-72 place-items-center rounded-lg bg-white dark:bg-zinc-900">
      <div className="flex items-center gap-3 text-sm font-medium text-zinc-600 dark:text-zinc-300">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-coral" />
        Loading tasks...
      </div>
    </div>
  );
}
