// helpers/dbHelpers.js
const db = require('../config/firebase');

// convert Firebase object to array with ids
function snapshotToArray(snapshot) {
  const val = snapshot.val();
  if (!val) return []; // nothing there
  return Object.keys(val).map(key => ({ id: key, ...val[key] }));
}

// get all items from a collection (users, expenses, income)
async function getAll(collection) {
  const snapshot = await db.ref(collection).once('value');
  return snapshotToArray(snapshot);
}

// get one item by id
async function getById(collection, id) {
  const snapshot = await db.ref(`${collection}/${id}`).once('value');
  if (!snapshot.exists()) return null;
  return { id, ...snapshot.val() };
}

// create new item
async function createItem(collection, data) {
  const ref = await db.ref(collection).push(data);
  return { id: ref.key, ...data };
}

// update item
async function updateItem(collection, id, data) {
  const itemRef = db.ref(`${collection}/${id}`);
  const snapshot = await itemRef.once('value');
  if (!snapshot.exists()) return null;
  await itemRef.update(data);
  return { id, ...snapshot.val(), ...data };
}

// delete item
async function deleteItem(collection, id) {
  const itemRef = db.ref(`${collection}/${id}`);
  const snapshot = await itemRef.once('value');
  if (!snapshot.exists()) return false;
  await itemRef.remove();
  return true;
}

module.exports = {
  getAll,
  getById,
  createItem,
  updateItem,
  deleteItem
};
