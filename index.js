const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = process.env.PORT || 3000;

// Create the connection configuration using Environment Variables
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306
});

app.get('/', (req, res) => {
  console.log("Attempting to connect to DB...");
  
  // Try a simple query
  connection.query('SELECT 1 + 1 AS solution', (err, results) => {
    if (err) {
      console.error("Database Error:", err);
      res.status(500).send(`
        <h1>Connection Failed ❌</h1>
        <p><strong>Error Message:</strong> ${err.message}</p>
        <p><strong>Code:</strong> ${err.code}</p>
      `);
      return;
    }
    
    console.log("Database connected!");
    res.send(`
      <h1>Connection Successful! ✅</h1>
      <p>Database responded. Test calculation (1+1): <strong>${results[0].solution}</strong></p>
    `);
  });
});

app.listen(port, () => {
  console.log(`Test server running on port ${port}`);
});