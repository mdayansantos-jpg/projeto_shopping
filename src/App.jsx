import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')

  const [user, setUser] = useState({
    id: 2, 
    userN: "Matheus", 
    Color: '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
  })

  const fetchMessages = async () => {
    try {
      const response = await fetch('http://localhost:3001/messages')
      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error('Erro ao buscar mensagens:', error)
    }
  }

  useEffect(() => {
    fetchMessages()
    // Atualiza a lista a cada 2 segundos (polling simples)
    const interval = setInterval(fetchMessages, 2000)
    return () => clearInterval(interval)
  }, [])

  const handleSendMessage = async () => {
    if (inputValue.trim() === '') return

    const newMessage = {
      text: inputValue,
      sender: user.userN,
      icon: user.Color
    }

    await fetch('http://localhost:3001/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMessage)
    })

    setInputValue('')
    fetchMessages()
  }

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/messages/${id}`, { method: 'DELETE' })
    fetchMessages()
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h1>Chat Shopping</h1>
      <div style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        height: '400px',
        overflowY: 'auto',
        padding: '1rem',
        marginBottom: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
      }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            alignSelf: msg.sender === user.userN ? 'flex-end' : 'flex-start',
            backgroundColor: msg.sender === user.userN ? '#208cffff' : '#e9ecef',
            color: msg.sender === user.userN ? '#fff' : '#333',
            padding: '0.5rem 1rem',
            borderRadius: '1rem',
            maxWidth: '70%',
            display: 'flex',
            alignItems: 'center'
          }}>
            {msg.text}{msg.icon && <div className="icon" style={{marginLeft: '8px', width:'25px', height:'25px', backgroundColor: msg.icon, borderRadius: '50%'}}></div>}
            {msg.sender === user.userN && <button onClick={() => handleDelete(msg.id)} style={{ marginLeft: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'white', fontWeight: 'bold' }} title="Deletar">✕</button>}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Digite sua mensagem..."
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button onClick={handleSendMessage}>Enviar</button>
      </div>
    </div>
  )
}

export default App
