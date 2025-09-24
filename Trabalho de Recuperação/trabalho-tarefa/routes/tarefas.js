// routes/tarefas.js
const express = require('express');
const router = express.Router();

let tarefas = [];
let nextId = 1;

// Listar todas
router.get('/', (req, res) => {
  res.json(tarefas);
});

// Criar
router.post('/', (req, res) => {
  const { titulo, descricao } = req.body;
  if (!titulo) return res.status(400).json({ error: 'Campo "titulo" é obrigatório' });

  const tarefa = {
    id: nextId++,
    titulo,
    descricao: descricao || '',
    concluida: false,
    criadoEm: new Date().toISOString()
  };
  tarefas.push(tarefa);
  res.status(201).json(tarefa);
});

// Atualizar
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const i = tarefas.findIndex(t => t.id === id);
  if (i === -1) return res.status(404).json({ error: 'Tarefa não encontrada' });

  const { titulo, descricao, concluida } = req.body;
  if (titulo !== undefined) tarefas[i].titulo = titulo;
  if (descricao !== undefined) tarefas[i].descricao = descricao;
  if (concluida !== undefined) tarefas[i].concluida = Boolean(concluida);
  tarefas[i].atualizadoEm = new Date().toISOString();

  res.json(tarefas[i]);
});

// Deletar
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const i = tarefas.findIndex(t => t.id === id);
  if (i === -1) return res.status(404).json({ error: 'Tarefa não encontrada' });

  tarefas.splice(i, 1);
  res.status(204).send();
});

module.exports = router;
