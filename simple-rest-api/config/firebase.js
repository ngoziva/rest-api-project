// config/firebase.js
const admin = require('firebase-admin');                     // 1
const serviceAccount = require('./serviceAccountKey.json');  // 2

admin.initializeApp({                                        // 3
  credential: admin.credential.cert(serviceAccount),         // 4
  databaseURL: process.env.FIREBASE_DB_URL                   // 5
});

const db = admin.database();                                 // 6
module.exports = db;                                         // 7
