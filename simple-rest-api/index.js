// index.js
require('dotenv').config();                 // 1
const express = require('express');         // 2
const app = express();                      // 3
const port = process.env.PORT || 3000;     // 4

// 5 - middleware to read JSON from requests
app.use(express.json());

// 6 - import routers
const usersRouter = require('./routes/users');
const expensesRouter = require('./routes/expenses');
const incomeRouter = require('./routes/income');

// 7 - root endpoint that explains API
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Simple REST API. Endpoints: GET/POST/PUT/DELETE for /users, /expenses, /income'
  });
});

// 8 - mount routers
app.use('/users', usersRouter);
app.use('/expenses', expensesRouter);
app.use('/income', incomeRouter);

// 9 - start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
