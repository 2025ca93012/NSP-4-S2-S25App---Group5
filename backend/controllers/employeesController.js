const initialData = require('../data/employees.json');

// In-memory employees array initialized from file
let employees = initialData.slice();

exports.getEmployees = (req, res) => {
  res.status(200).json(employees);
};

exports.addEmployee = (req, res) => {
  const { name, department, email } = req.body || {};
  if (!name || !department || !email) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  const ids = employees.map((e) => e.id || 0);
  const id = ids.length ? Math.max(...ids) + 1 : 1;
  const emp = { id, name, department, email };
  employees.push(emp);
  return res.status(200).json(emp);
};

exports.deleteEmployee = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = employees.findIndex((e) => e.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const removed = employees.splice(idx, 1)[0];
  return res.status(200).json(removed);
};

// Helper for tests to reset in-memory data
exports._reset = () => {
  employees = initialData.slice();
};
