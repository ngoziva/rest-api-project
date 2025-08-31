// routes/income.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/incomeController'); // correct controller

// connect endpoints to correct controller functions
router.get('/', ctrl.getIncome);
router.post('/', ctrl.createIncome);
router.put('/:id', ctrl.updateIncome);
router.delete('/:id', ctrl.deleteIncome);

module.exports = router;

