import express from "express";
import {
  createTask,
  deleteTask,
  getTasks,
  getTaskStats,
  updateTask,
} from "../controllers/taskController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { validateTask } from "../middleware/validateTask.js";

const router = express.Router();

router.get("/", asyncHandler(getTasks));
router.get("/stats", asyncHandler(getTaskStats));
router.post("/", validateTask, asyncHandler(createTask));
router.put("/:id", validateTask, asyncHandler(updateTask));
router.delete("/:id", asyncHandler(deleteTask));

export default router;
