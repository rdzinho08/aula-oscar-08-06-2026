import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

let chats = [
  {
    id: "order-101",
    orderStatus: "Em andamento",
    customer: { 
      id: "user_client_1", 
      name: "Ana Souza" 
    },
    agent: { 
      id: "user_agent_1", 
      name: "Mayara (Suporte)", 
      phone: "(11) 99999-8888" 
    },
    messages: [
      { id: 1, sender: "system", text: "Atendimento iniciado pelo suporte.", timestamp: "20:15" },
      { id: 2, sender: "agent", text: "Olá Ana, sou a Mayara do suporte. Como posso te ajudar hoje?", timestamp: "20:16" },
      { id: 3, sender: "customer", text: "Olá! Meu aplicativo está fechando sozinho quando tento finalizar uma compra.", timestamp: "20:18" }
    ]
  }
];

// --- ROTAS DA API ---


app.get('/api/chats/:orderId', (req, res) => {
  const chat = chats.find(c => c.id === req.params.orderId);
  if (!chat) {
    return res.status(404).json({ error: "Chat/Pedido não encontrado." });
  }
  res.json(chat);
});

app.post('/api/chats/:orderId/messages', (req, res) => {
  const { orderId } = req.params;
  const { sender, text } = req.body;

  if (!sender || !text) {
    return res.status(400).json({ error: "Os campos 'sender' e 'text' são obrigatórios." });
  }

  const chat = chats.find(c => c.id === orderId);
  if (!chat) {
    return res.status(404).json({ error: "Chat não encontrado." });
  }

  const now = new Date();
  const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const newMessage = {
    id: chat.messages.length + 1,
    sender,
    text,
    timestamp
  };

  chat.messages.push(newMessage);
  res.status(201).json(newMessage);
});

// --- SERVIR INTERFACE FRONT-END (OPCIONAL) ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor de suporte rodando em: http://localhost:${PORT}`);
});