import React from 'react';
import { User, Bot } from 'lucide-react';

const ChatMessage = ({ message }) => {
    const isBot = message.sender === 'bot';

    return (
        <div className={`chat-message ${isBot ? 'bot' : 'user'} fade-in`}>
            <div className="message-icon">
                {isBot ? <Bot size={20} /> : <User size={20} />}
            </div>
            <div className="message-bubble">
                <p>{message.text}</p>
                <span className="message-time">{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
        </div>
    );
};

export default ChatMessage;
