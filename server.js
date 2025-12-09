const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

// "Banco" em memória (MVP)
const confirmados = [];

// Middlewares
app.use(cors());
app.use(express.json());

// Rota para criar confirmação
app.post('/api/confirmados', (req, res) => {
  const { nome, telefone, acompanhantes } = req.body;

  if (!nome || !nome.trim()) {
    return res.status(400).json({ error: 'Nome é obrigatório' });
  }

  const novo = {
    id: Date.now().toString(),
    nome: nome.trim(),
    telefone: telefone || '',
    acompanhantes: acompanhantes || 0,
    created_at: new Date().toISOString()
  };

  confirmados.push(novo);
  return res.status(201).json(novo);
});

// Rota para listar confirmações (usada no admin)
app.get('/api/confirmados', (req, res) => {
  return res.json(confirmados);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
