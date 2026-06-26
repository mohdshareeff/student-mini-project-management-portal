import crypto from "node:crypto";

const tasks = [
  {
    _id: crypto.randomUUID(),
    title: "React Assignment",
    description: "Finish the dashboard and task form UI.",
    status: "Pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: crypto.randomUUID(),
    title: "Backend API",
    description: "Test CRUD APIs using Postman.",
    status: "In Progress",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

function applyQuery(items, query) {
  const { search = "", status = "All", sort = "newest" } = query;
  const searchText = search.trim().toLowerCase();

  let result = [...items];

  if (searchText) {
    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(searchText) ||
        task.description.toLowerCase().includes(searchText),
    );
  }

  if (status !== "All") {
    result = result.filter((task) => task.status === status);
  }

  result.sort((a, b) => {
    if (sort === "oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
    if (sort === "title") {
      return a.title.localeCompare(b.title);
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return result;
}

export const memoryTaskStore = {
  find(query) {
    return applyQuery(tasks, query);
  },

  create(data) {
    const now = new Date().toISOString();
    const task = {
      _id: crypto.randomUUID(),
      title: data.title.trim(),
      description: data.description.trim(),
      status: data.status || "Pending",
      createdAt: now,
      updatedAt: now,
    };
    tasks.unshift(task);
    return task;
  },

  update(id, data) {
    const task = tasks.find((item) => item._id === id);
    if (!task) return null;

    task.title = data.title.trim();
    task.description = data.description.trim();
    task.status = data.status;
    task.updatedAt = new Date().toISOString();

    return task;
  },

  remove(id) {
    const index = tasks.findIndex((item) => item._id === id);
    if (index === -1) return null;
    const [deletedTask] = tasks.splice(index, 1);
    return deletedTask;
  },

  stats() {
    return {
      total: tasks.length,
      pending: tasks.filter((task) => task.status === "Pending").length,
      inProgress: tasks.filter((task) => task.status === "In Progress").length,
      completed: tasks.filter((task) => task.status === "Completed").length,
    };
  },
};
