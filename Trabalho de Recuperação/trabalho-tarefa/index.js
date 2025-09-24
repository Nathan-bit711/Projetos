// index.js
const express = require('express');
const tarefasRouter = require('./routes/tarefas');

const app = express();
app.use(express.json()); // necessário para ler JSON no body

// Rotas
app.use('/tarefas', tarefasRouter);

// Rota genérica para erros 404
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Subir servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
