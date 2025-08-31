// routes/expenses.js
const express = require('express');
const router = express.Router();

// import the expense controller
const ctrl = require('../controllers/expensesController');

// check if controller is loaded (you can remove this later)
// console.log('ctrl = ', ctrl);

// connect endpoints to controller functions
router.get('/', ctrl.getExpenses);
router.post('/', ctrl.createExpense);
router.put('/:id', ctrl.updateExpense);
router.delete('/:id', ctrl.deleteExpense);

// export router so index.js can use it
module.exports = router;
