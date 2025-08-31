// controllers/incomeController.js
const dbHelpers = require('../helpers/dbHelpers');

async function getIncome(req, res) {
  try {
    const items = await dbHelpers.getAll('income');
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Database error' });
  }
}

async function createIncome(req, res) {
  try {
    const { amount, source } = req.body;
    if (amount == null || source == null) {
      return res.status(400).json({ success: false, error: 'amount and source required' });
    }
    const newItem = await dbHelpers.createItem('income', { amount, source });
    res.status(201).json({ success: true, data: newItem });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not create income' });
  }
}

async function updateIncome(req, res) {
  try {
    const id = req.params.id;
    const updated = await dbHelpers.updateItem('income', id, req.body);
    if (!updated) return res.status(404).json({ success: false, error: 'Income not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not update income' });
  }
}

async function deleteIncome(req, res) {
  try {
    const id = req.params.id;
    const ok = await dbHelpers.deleteItem('income', id);
    if (!ok) return res.status(404).json({ success: false, error: 'Income not found' });
    res.json({ success: true, data: { id } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not delete income' });
  }
}

module.exports = { getIncome, createIncome, updateIncome, deleteIncome };
