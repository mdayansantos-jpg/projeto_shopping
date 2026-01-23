const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

let messages = [
  { id: 1, text: 'Bem-vindo ao chat!', sender: 'bot' }
];

// READ - Listar todas as mensagens
app.get('/messages', (req, res) => {
  res.json(messages)
})
// CREATE - Criar nova mensagem
app.post('/messages', (req, res) => {
  const { text, sender, icon } = req.body;
  const newMessage = {
    id: Date.now(),
    text,
    sender,
    icon
  };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});

// UPDATE - Atualizar mensagem (exemplo de implementação)
app.put('/messages/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = messages.findIndex(m => m.id === id);
  if (index !== -1  && messages ) {
    messages[index] = { ...messages[index], ...req.body };
    res.json(messages[index]);
  } else {
    res.status(404).json({ error: 'Mensagem não encontrada' });
  }
});

// DELETE - Deletar mensagem
app.delete('/messages/:id', (req, res) => {
  const id = parseInt(req.params.id);
  messages = messages.filter(m => m.id !== id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});