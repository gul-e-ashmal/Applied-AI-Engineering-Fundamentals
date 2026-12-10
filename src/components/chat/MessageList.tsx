import React from 'react'
import type { Message } from './types'
import MessageBubble from './MessageBubble';


interface MessageListProps {
    messages: Message[]
}

const MessageList = ({ messages }: MessageListProps) => {
    if (messages.length === 0) {
        return (
            <div className="message-list empty">
                <p className="placeholder-text">
                    Describe a diagram and the AI will create it for you.
                </p>
            </div>
        );
    }
    return (
        <div>
            {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
            ))}
        </div>
    )
}

export default MessageList