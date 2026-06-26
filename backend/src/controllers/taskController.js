import Task from "../models/Task.js";
import { memoryTaskStore } from "../models/memoryTaskStore.js";

function buildMongoQuery({ search = "", status = "All" }) {
  const query = {};

  if (search.trim()) {
    query.$or = [
      { title: { $regex: search.trim(), $options: "i" } },
      { description: { $regex: search.trim(), $options: "i" } },
    ];
  }

  if (status !== "All") {
    query.status = status;
  }

  return query;
}

function buildSort(sort = "newest") {
  if (sort === "oldest") return { createdAt: 1 };
  if (sort === "title") return { title: 1 };
  return { createdAt: -1 };
}

export async function getTasks(req, res) {
  if (global.useMemoryStore) {
    return res.json(memoryTaskStore.find(req.query));
  }

  const tasks = await Task.find(buildMongoQuery(req.query)).sort(buildSort(req.query.sort));
  res.json(tasks);
}

export async function createTask(req, res) {
  if (global.useMemoryStore) {
    return res.status(201).json(memoryTaskStore.create(req.body));
  }

  const task = await Task.create(req.body);
  res.status(201).json(task);
}

export async function updateTask(req, res) {
  if (global.useMemoryStore) {
    const task = memoryTaskStore.update(req.params.id, req.body);
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json(task);
  }

  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

export async function deleteTask(req, res) {
  if (global.useMemoryStore) {
    const task = memoryTaskStore.remove(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json({ message: "Task deleted" });
  }

  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
}

export async function getTaskStats(req, res) {
  if (global.useMemoryStore) {
    return res.json(memoryTaskStore.stats());
  }

  const [total, pending, inProgress, completed] = await Promise.all([
    Task.countDocuments(),
    Task.countDocuments({ status: "Pending" }),
    Task.countDocuments({ status: "In Progress" }),
    Task.countDocuments({ status: "Completed" }),
  ]);

  res.json({ total, pending, inProgress, completed });
}
