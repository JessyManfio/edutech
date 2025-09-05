const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'db.json');
function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return { beneficiarios: [] };
  }
}
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// Static (frontend)
app.use(express.static(path.join(__dirname, '..', 'public')));

// API routes
app.get('/api/beneficiarios', (req, res) => {
  res.json(readDB().beneficiarios);
});

app.post('/api/beneficiarios', (req, res) => {
  const db = readDB();
  const novo = {
    id: Date.now(),
    nome: req.body.nome || '',
    documento: req.body.documento || '',
    contato: req.body.contato || '',
    projeto: req.body.projeto || '',
    status: req.body.status || 'Ativo',
    criadoEm: new Date().toISOString()
  };
  db.beneficiarios.push(novo);
  writeDB(db);
  res.status(201).json(novo);
});

app.put('/api/beneficiarios/:id', (req, res) => {
  const db = readDB();
  const id = Number(req.params.id);
  const idx = db.beneficiarios.findIndex(b => b.id === id);
  if (idx < 0) return res.sendStatus(404);
  db.beneficiarios[idx] = { ...db.beneficiarios[idx], ...req.body };
  writeDB(db);
  res.json(db.beneficiarios[idx]);
});

app.delete('/api/beneficiarios/:id', (req, res) => {
  const db = readDB();
  const id = Number(req.params.id);
  const before = db.beneficiarios.length;
  db.beneficiarios = db.beneficiarios.filter(b => b.id !== id);
  writeDB(db);
  if (db.beneficiarios.length === before) return res.sendStatus(404);
  res.sendStatus(204);
});

// fallback to index.html for root
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
