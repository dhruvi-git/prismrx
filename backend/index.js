const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Low, JSONFile } = require('lowdb');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Simple lowdb JSON file for persistence (no external DB required)
const dbFile = path.join(__dirname, 'db.json');
const adapter = new JSONFile(dbFile);
const db = new Low(adapter);

(async () => {
  await db.read();
  db.data = db.data || { history: [] };
  await db.write();
})();

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Save user history (example)
app.post('/api/history', async (req, res) => {
  const item = req.body;
  await db.read();
  db.data.history.push({...item, savedAt: new Date().toISOString()});
  await db.write();
  res.json({ ok: true });
});

app.get('/api/history', async (req,res) => {
  await db.read();
  res.json(db.data.history || []);
});

// Serve frontend build if available
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req,res) => {
    res.sendFile(path.join(distPath,'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
