
/* server.js */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory data storage
let tasks = [
  { id: 1, text: 'Learn Node.js' },
  { id: 2, text: 'Build an Express API' },
  { id: 3, text: 'Deploy the server' },
  { id: 4, text: 'Deploy the server' },
  { id: 5, text: 'Deploy the server' },
  { id: 6, text: 'Deploy the server' },
  { id: 7, text: 'Deploy the server' },
  { id: 8, text: 'Deploy the server' },
  { id: 9, text: 'Deploy the server' },

];

// Helper function to get the next unique ID
const getNextId = () => {
  const maxId = tasks.reduce((max, task) => Math.max(max, task.id), 0);
  return maxId + 1;
};

// GET /api/tasks: Retrieve all tasks
app.get('/', (req, res) => {
  res.json(tasks);
});

// POST /api/tasks: Add a new task
app.post('/', (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Task text is required' });
  }

  const newTask = {
    id: getNextId(),
    text
  };

  tasks.push(newTask);
  res.status(201).json(newTask); // Respond with the newly created task
});

// app.get('/', (req, res) => {
//   res.send('Welcome to the Task API!');
// });

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});