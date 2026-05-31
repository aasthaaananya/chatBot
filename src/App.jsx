import { useState } from 'react'
import { ChatInput } from './components/ChatInput.jsx'
import './App.css'
import ChatMessages from './components/ChatMessages'




function App() {
  const [chatMessages, setChatMessages] = useState([])

  return (
    <div className="app-container">
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
      <div className="chat-window">
        <ChatMessages
          chatMessages={chatMessages}
        />
      </div>
    </div>
  )
}

export default App
