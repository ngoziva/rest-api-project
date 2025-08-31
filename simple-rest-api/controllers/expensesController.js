// controllers/expensesController.js
const dbHelpers = require('../helpers/dbHelpers');

// GET /expenses - list all expenses
async function getExpenses(req, res) {
  try {
    const items = await dbHelpers.getAll('expenses');
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Database error' });
  }
}

// POST /expenses - create a new expense
async function createExpense(req, res) {
  try {
    const { amount, description } = req.body;
    if (amount == null || description == null) {
      return res
        .status(400)
        .json({ success: false, error: 'amount and description required' });
    }
    const newItem = await dbHelpers.createItem('expenses', { amount, description });
    res.status(201).json({ success: true, data: newItem });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not create expense' });
  }
}

// PUT /expenses/:id - update existing expense
async function updateExpense(req, res) {
  try {
    const id = req.params.id;
    const updated = await dbHelpers.updateItem('expenses', id, req.body);
    if (!updated)
      return res.status(404).json({ success: false, error: 'Expense not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not update expense' });
  }
}

// DELETE /expenses/:id - remove expense
async function deleteExpense(req, res) {
  try {
    const id = req.params.id;
    const ok = await dbHelpers.deleteItem('expenses', id);
    if (!ok)
      return res.status(404).json({ success: false, error: 'Expense not found' });
    res.json({ success: true, data: { id } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not delete expense' });
  }
}

// export all four functions correctly
module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
};
