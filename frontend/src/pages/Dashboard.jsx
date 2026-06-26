import { Moon, Plus, Search, SortAsc, Sun } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  createTask,
  deleteTask,
  fetchStats,
  fetchTasks,
  updateTask,
} from "../api/tasks.js";
import ConfirmModal from "../components/ConfirmModal.jsx";
import EmptyState from "../components/EmptyState.jsx";
import LoadingScreen from "../components/LoadingScreen.jsx";
import StatsCards from "../components/StatsCards.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskForm from "../components/TaskForm.jsx";
import { useDarkMode } from "../hooks/useDarkMode.js";

export default function Dashboard() {
  const { isDark, setIsDark } = useDarkMode();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("All");
  const [sort, setSort] = useState("newest");

  const query = useMemo(
    () => ({ search, status: activeSection, sort }),
    [search, activeSection, sort],
  );

  async function loadData() {
    try {
      setLoading(true);
      const [tasksData, statsData] = await Promise.all([fetchTasks(query), fetchStats()]);
      setTasks(tasksData);
      setStats(statsData);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timeout = setTimeout(loadData, 250);
    return () => clearTimeout(timeout);
  }, [query]);

  function openCreateForm() {
    setEditingTask(null);
    setIsFormOpen(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  function closeForm() {
    setEditingTask(null);
    setIsFormOpen(false);
  }

  async function handleSubmit(payload) {
    try {
      setSaving(true);
      if (editingTask) {
        await updateTask(editingTask._id, payload);
        toast.success("Task updated successfully");
      } else {
        await createTask(payload);
        toast.success("Task created successfully");
      }
      closeForm();
      await loadData();
    } catch (error) {
      const errors = error.response?.data?.errors;
      toast.error(errors?.[0] || error.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;

    try {
      await deleteTask(deleteTarget._id);
      toast.success("Task deleted");
      setDeleteTarget(null);
      await loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  }

  return (
    <main className="min-h-screen bg-zinc-100 text-zinc-950 dark:bg-zinc-950 dark:text-white">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex justify-end">
          <button
            className="icon-btn h-10 w-10 bg-white shadow-soft dark:bg-zinc-900"
            onClick={() => setIsDark((current) => !current)}
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>

        <header className="flex flex-col gap-4 rounded-lg bg-white p-5 shadow-soft dark:bg-zinc-900 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-coral">Student Mini Project Portal</p>
            <h1 className="mt-2 text-3xl font-bold text-zinc-950 dark:text-white">Task Dashboard</h1>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary" onClick={openCreateForm}>
              <Plus size={18} />
              New
            </button>
          </div>
        </header>

        <StatsCards
          stats={stats}
          activeStatus={activeSection}
          onSelectStatus={setActiveSection}
        />

        <div className="grid gap-6">
          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 rounded-lg bg-white p-4 shadow-soft dark:bg-zinc-900 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
                  {activeSection === "All" ? "All Tasks" : `${activeSection} Tasks`}
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {tasks.length} {tasks.length === 1 ? "task" : "tasks"} in this section
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_160px] lg:w-[520px]">
              <label className="control-with-icon">
                <Search size={18} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search tasks"
                  className="w-full bg-transparent outline-none"
                />
              </label>
              <label className="control-with-icon">
                <SortAsc size={18} />
                <select value={sort} onChange={(event) => setSort(event.target.value)} className="w-full bg-transparent outline-none">
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="title">Title</option>
                </select>
              </label>
              </div>
            </div>

            {loading ? (
              <LoadingScreen />
            ) : tasks.length === 0 ? (
              <EmptyState onCreate={openCreateForm} />
            ) : (
              <div className="grid gap-4 xl:grid-cols-2">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={openEditForm}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </section>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete task?"
        message={`This will permanently delete "${deleteTarget?.title}".`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      {isFormOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/45 px-4 py-6">
          <div className="w-full max-w-lg">
            <TaskForm
              editingTask={editingTask}
              onCancel={closeForm}
              onSubmit={handleSubmit}
              saving={saving}
            />
          </div>
        </div>
      )}
    </main>
  );
}
