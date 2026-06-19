const express = require('express');
const router = express.Router();
const { getEmployees, addEmployee, deleteEmployee } = require('../controllers/employeesController');

router.get('/', getEmployees);
router.post('/', addEmployee);
router.delete('/:id', deleteEmployee);

module.exports = router;
