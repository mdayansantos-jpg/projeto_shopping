import { useState } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Bem-vindo ao chat!', sender: 'bot' }
  ])
  const [inputValue, setInputValue] = useState('')

  const [user, setUser] = useState({
    id: 2, 
    userN: "Matheus", 
    Color: '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
  })

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return

    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: user.userN,
      icon: user.Color
    }

    setMessages([...messages, newMessage])
    setInputValue('')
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
