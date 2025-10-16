const express = require('express');
const app = express();
app.use(express.json());

let tasks = [];
let nextId = 1;

// POST /tasks: Create a new task
app.post('/tasks', (req, res) => {
  const { title, description, status } = req.body;
  if (!title || !status || !["in-progress", "completed"].includes(status)) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const task = { id: nextId++, title, description, status };
  tasks.push(task);
  res.status(201).json(task);
});

// GET /tasks: Get all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// GET /tasks/:id: Get task by ID
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// PUT /tasks/:id: Update task by ID
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  const { title, description, status } = req.body;
  if (status && !["in-progress", "completed"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  if (title) task.title = title;
  if (description) task.description = description;
  if (status) task.status = status;
  res.json(task);
});

// DELETE /tasks/:id: Delete task by ID
app.delete('/tasks/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Task not found" });
  tasks.splice(idx, 1);
  res.status(204).send();
});

app.listen(3000, () => console.log('API running on port 3000'));