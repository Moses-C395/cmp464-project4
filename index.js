const express = require('express');
const app = express();
const pool = require('./db');
const queries = require('./queries'); // ✅ Required for route handling
require('dotenv').config();

app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('API is working!');
});

// CRUD routes
app.get('/users', queries.getUsers);
app.get('/users/:id', queries.getUserById);
app.post('/users', queries.createUser);
app.put('/users/:id', queries.updateUser);
app.delete('/users/:id', queries.deleteUser);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
