const express = require('express');
const cors = require('cors');
const employeesRouter = require('./routes/employees');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/employees', employeesRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Employee Directory API' });
});

// 404 for unknown API routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

module.exports = app;
