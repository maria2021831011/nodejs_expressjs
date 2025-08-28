const express = require("express");
const router = express.Router();

// In-memory storage
let tasks = [];
let nextId = 1;

// Helper: validate task input
function validateTask(task) {
  if (!task.title || typeof task.title !== "string") {
    return "Title is required and must be a string";
  }
  if (task.status && !["To Do", "In Progress", "Completed"].includes(task.status)) {
    return "Invalid status. Must be 'To Do', 'In Progress' or 'Completed'";
  }
  return null;
}

// CREATE new task
router.post("/", (req, res) => {
  const { title, description, status } = req.body;
  const error = validateTask({ title, status });
  if (error) return res.status(400).json({ error });

  const task = {
    id: nextId++,
    title,
    description: description || "",
    status: status || "To Do"
  };
  tasks.push(task);
  res.status(201).json(task);
});

// READ all tasks with optional filtering & search
router.get("/", (req, res) => {
  let result = [...tasks];
  const { status, search } = req.query;

  // Filter by status
  if (status) {
    result = result.filter(t => t.status.toLowerCase() === status.toLowerCase());
  }

  // Search by title or description
  if (search) {
    result = result.filter(
      t =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(result);
});

// READ single task by ID
router.get("/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// UPDATE task
router.put("/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });

  const { title, description, status } = req.body;
  const error = validateTask({ title, status });
  if (error) return res.status(400).json({ error });

  if (title) task.title = title;
  if (description) task.description = description;
  if (status) task.status = status;

  res.json(task);
});

// DELETE task
router.delete("/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Task not found" });

  const deletedTask = tasks.splice(index, 1);
  res.json({ message: "Task deleted", task: deletedTask[0] });
});

module.exports = router;
