import { useState } from 'react'
import { Chatbot } from 'supersimpledev'

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("")

  function saveInputText(event) {
    setInputText(event.target.value)
  }

  function sendMessage() {
    if (!inputText.trim()) return

    const response =
      typeof Chatbot !== 'undefined' && typeof Chatbot.getResponse === 'function'
        ? Chatbot.getResponse(inputText)
        : "(no response available)"

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "User",
        id: crypto.randomUUID()
      },
      {
        message: response,
        sender: "Chatbot",
        id: crypto.randomUUID()
      }
    ]

    setChatMessages(newChatMessages)
    setInputText("")
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Type your message..."
        onChange={saveInputText}
        value={inputText}
        className="chat-input"
      />
      <button
        onClick={() => {
          sendMessage()
        }}
        className="send-button"
      >
        Send
      </button>
    </div>
  )
}

function ChatMessage(props) {
  const message = props.message

  if (props.sender === "User") {
    return (
      <div className={props.sender === 'User' ? 'chat-message user-message' : 'chat-message chatbot-message'}>
        {message}
        <img
          src={UserProfileImage}
          alt="User"
          width="50"
          height="50"
        />
      </div>
    )
  } else {
    return (
      <div className={props.sender === 'User' ? 'chat-message user-message' : 'chat-message chatbot-message'}>
        {message}
        <img
          src={RobotProfileImage}
          alt="Chatbot"
          width="50"
          height="50"
        />
      </div>
    )
  }
}