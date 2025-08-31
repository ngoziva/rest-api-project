// controllers/usersController.js
const dbHelpers = require('../helpers/dbHelpers');

async function getUsers(req, res) {
  try {
    const items = await dbHelpers.getAll('users');
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Database error' });
  }
}

async function createUser(req, res) {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, error: 'name and email required' });
    }
    const newUser = await dbHelpers.createItem('users', { name, email });
    res.status(201).json({ success: true, data: newUser });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not create user' });
  }
}

async function updateUser(req, res) {
  try {
    const id = req.params.id;
    const updated = await dbHelpers.updateItem('users', id, req.body);
    if (!updated) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not update user' });
  }
}

async function deleteUser(req, res) {
  try {
    const id = req.params.id;
    const ok = await dbHelpers.deleteItem('users', id);
    if (!ok) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, data: { id } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not delete user' });
  }
}

module.exports = { getUsers, createUser, updateUser, deleteUser };
