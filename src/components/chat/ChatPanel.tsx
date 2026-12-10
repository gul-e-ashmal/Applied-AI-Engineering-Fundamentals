import React from 'react'
import MessageList from './MessageList'
import type { Message } from './types'
import './chat.css'

const ChatPanel = () => {
  const [messages, setMessages] = React.useState<Message[]>([])
  const [input, setInput] = React.useState<string>('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Non-functional — wired up in lesson 3
  };

  return (
    <div className="chat-panel">
    <div className="chat-header">
        <h2>Chat</h2>
    </div>
    <MessageList messages={messages} />
    <form className="chat-input-form" onSubmit={handleSubmit}>
        <input 
        type="text" 
        className="chat-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe a diagram..." />
        <button type="submit" className="chat-send-btn">Send</button>
    </form>
    </div>
  )
}

export default ChatPanel