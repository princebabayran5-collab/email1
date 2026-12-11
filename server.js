const express = require('express');
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const dbPath = path.join(__dirname, 'inventory.db');

let db;

async function startServer() {
  const SQL = await initSqlJs();

  if (fs.existsSync(dbPath)) {
    const file = fs.readFileSync(dbPath);
    db = new SQL.Database(file);
  } else {
    db = new SQL.Database();
  }

  db.run(`
        CREATE TABLE IF NOT EXISTS visitors (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            first_name TEXT NOT NULL,
            second_name TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `);

  saveDatabase();

  app.get('/api/reset', (req, res) => {
    db.run('DELETE FROM visitors');
    db.run("DELETE FROM sqlite_sequence WHERE name = 'visitors'");

    saveDatabase();

    res.send('All visitors cleared. Numbering reset to 1.');
  });

  app.get('/api/visitors', (req, res) => {
    const result = db.exec(
      'SELECT id, first_name, second_name FROM visitors ORDER BY id ASC'
    );

    if (result.length === 0) {
      return res.json([]);
    }

    const visitors = result[0].values.map((row) => ({
      number: row[0],
      firstName: row[1],
      secondName: row[2],
    }));

    res.json(visitors);
  });

  app.post('/api/register', (req, res) => {
    const { firstName, secondName } = req.body;

    if (!firstName || !secondName) {
      return res.status(400).json({
        error: 'Both names are required.',
      });
    }

    db.run('INSERT INTO visitors (first_name, second_name) VALUES (?, ?)', [
      firstName,
      secondName,
    ]);

    const number = db.exec('SELECT last_insert_rowid() AS id')[0].values[0][0];

    saveDatabase();

    res.json({
      number,
      firstName,
      secondName,
    });
  });

  app.listen(process.env.PORT || 3000, () => {
    console.log('Server is running!');
  });
}

function saveDatabase() {
  const data = db.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}

startServer().catch(console.error);
