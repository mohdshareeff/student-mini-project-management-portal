import { Save, X } from "lucide-react";
import { useEffect, useState } from "react";

const initialForm = {
  title: "",
  description: "",
  status: "Pending",
};

export default function TaskForm({ editingTask, onCancel, onSubmit, saving }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(
      editingTask
        ? {
            title: editingTask.title,
            description: editingTask.description,
            status: editingTask.status,
          }
        : initialForm,
    );
    setErrors({});
  }, [editingTask]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function validate() {
    const nextErrors = {};
    if (form.title.trim().length < 3) nextErrors.title = "Title must be at least 3 characters";
    if (form.description.trim().length < 5) {
      nextErrors.description = "Description must be at least 5 characters";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 shadow-soft dark:bg-zinc-900">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
            {editingTask ? "Edit Task" : "Create Task"}
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Keep the details clear and short.
          </p>
        </div>
        <button className="icon-btn" type="button" onClick={onCancel} aria-label="Close form">
          <X size={18} />
        </button>
      </div>

      <label className="field-label mt-5" htmlFor="title">
        Title
      </label>
      <input
        id="title"
        name="title"
        className="field-input"
        value={form.title}
        onChange={updateField}
        placeholder="React Assignment"
      />
      {errors.title && <p className="field-error">{errors.title}</p>}

      <label className="field-label mt-4" htmlFor="description">
        Description
      </label>
      <textarea
        id="description"
        name="description"
        className="field-input min-h-28 resize-y"
        value={form.description}
        onChange={updateField}
        placeholder="Finish dashboard and test API connection"
      />
      {errors.description && <p className="field-error">{errors.description}</p>}

      <label className="field-label mt-4" htmlFor="status">
        Status
      </label>
      <select id="status" name="status" className="field-input" value={form.status} onChange={updateField}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button className="btn-primary mt-5 w-full" type="submit" disabled={saving}>
        <Save size={18} />
        {saving ? "Saving..." : editingTask ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
}
