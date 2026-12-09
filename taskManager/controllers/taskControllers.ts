import { type Response, type Request } from "express";

import Task from "../models/task.js";

export const createTask = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { title, description, completed } = req.body;

    const task = await Task.create({
      title,
      description,
      completed,
    });
    res.status(200).json({ message: "task created successfully", task });
  } catch (err) {
    res.status(400).json({
      message: "failed.create task",
      error: err instanceof Error ? err.message : "unknown error",
    });
  }
};

//get all task

export const getTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find();
    res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    res.status(400).json({
      message: "failed to fetch task",
      error: err instanceof Error ? err.message : "unknown error",
    });
  }
};

//get single task

export const getTaskById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404).json({
        message: "task not found",
      });
      return;
    }
    res.status(200).json({ task });
  } catch (error) {
    res.status(400).json({
      message: "failed to get task",
      error: error instanceof Error ? error.message : "unknown error",
    });
  }
};

// delete task
export const deleteTask = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      res.status(404).json({
        message: "task not found",
      });
      return;
    }
    res.status(200).json({ message: "task deleted successfully" });
  } catch (err) {
    res.status(400).json({
      message: "invalid task id",
      error: err instanceof Error ? err.message : "unknown error",
    });
  }
};

//update task

export const updateTask = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { completed, description, title } = req.body;
    const uptask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, completed },
      { new: true, runValidators: true },
    );

    if (!uptask) {
      res.status(404).json({
        message: "cannot find the task",
      });
      return;
    }
    res.status(200).json({
      message: "task updated successfully",
      uptask,
    });
  } catch (error) {
    res.status(400).json({
      message: "invalid task id",
      error: error instanceof Error ? error.message : "unknown error",
    });
  }
};
