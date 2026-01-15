import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];
let id = 1;

// Test route
app.get('/', (req, res) => {
  res.send('CRUD backend running 🚀');
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Create task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;

  const task = { id, title };
  tasks.push(task);
  id++;

  res.json(task);
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const { title } = req.body;

  const task = tasks.find(t => t.id === taskId);
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  task.title = title;
  res.json(task);
});

// Delete task
app.delete('/api/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  tasks = tasks.filter(t => t.id !== taskId);
  res.json({ message: 'Task deleted' });
});

app.listen(5000, () => {
  console.log('Backend running on http://localhost:5000');
});
