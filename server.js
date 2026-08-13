import express from 'express';
import cors from 'cors';
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// In-memory storage for todos
let todos = [];

// Generate unique ID
const generateTodoId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

// Create a new task
app.post('/api/todos', (req, res) => {
  const { todo, completed } = req.body;

  // Validate request body
  if (!todo || typeof todo !== 'string') {
    return res.status(400).json({ error: 'Invalid todo. Must be a non-empty string.' });
  }

  const newTodo = {
    id: generateTodoId(),
    todo: todo.trim(),
    completed: completed || false
  };

  todos.unshift(newTodo);
  res.status(201).json(newTodo);
});

// Get all tasks
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// Update a task
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { todo, completed } = req.body;

  const todoItem = todos.find(t => t.id === id);
  if (!todoItem) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  if (todo !== undefined) todoItem.todo = todo;
  if (completed !== undefined) todoItem.completed = completed;

  res.json(todoItem);
});

// Delete a task
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const deletedTodo = todos.splice(index, 1);
  res.json(deletedTodo[0]);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
  