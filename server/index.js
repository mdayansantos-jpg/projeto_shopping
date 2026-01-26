const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config(); // Carrega as variáveis de ambiente do arquivo .env
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// A string de conexão agora é lida de forma segura do arquivo .env
const mongoURI = process.env.MONGO_URI;

// Conectar ao MongoDB
mongoose.connect(mongoURI)
  .then(() => console.log('Conectado ao MongoDB'))
  .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// Definição do Schema e Modelo para Mensagens
const messageSchema = new mongoose.Schema({
  text: String,
  sender: String,
  icon: String,
});

const Message = mongoose.model('Message', messageSchema);

// READ - Listar todas as mensagens
app.get('/messages', async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar mensagens' });
  }
});

// CREATE - Criar nova mensagem
app.post('/messages', async (req, res) => {
  const { text, sender, icon } = req.body;
  const newMessage = new Message({ text, sender, icon });
  await newMessage.save();
  res.status(201).json(newMessage);
});

// UPDATE - Atualizar mensagem (exemplo de implementação)
app.put('/messages/:id', async (req, res) => {
  const { id } = req.params;
  // { new: true } retorna o objeto atualizado
  const updatedMessage = await Message.findByIdAndUpdate(id, req.body, { new: true });
  
  if (updatedMessage) {
    res.json(updatedMessage);
  } else {
    res.status(404).json({ error: 'Mensagem não encontrada' });
  }
});

// DELETE - Deletar mensagem
app.delete('/messages/:id', async (req, res) => {
  const { id } = req.params;
  await Message.findByIdAndDelete(id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});