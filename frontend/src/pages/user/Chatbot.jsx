import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Plane, Loader2 } from 'lucide-react';
import { chatbotAPI } from '../../services/api';
import './Chatbot.css';

const Chatbot = () => {
    const [messages, setMessages] = useState([
        { sender: 'Bot', text: 'Hello! I am TravelGenie AI. How can I help you today? You can ask me to track a PNR, plan a trip, or check refund status.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef();

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { sender: 'User', text: input };
        setMessages([...messages, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo')) || {};
            const { data } = await chatbotAPI.sendQuery({ userId: userInfo._id, message: input });
            setMessages(prev => [...prev, { sender: 'Bot', text: data.response }]);
        } catch (err) {
            setMessages(prev => [...prev, { sender: 'Bot', text: 'Sorry, I am having trouble connecting. Please try again later.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chatbot-page fade-in">
            <div className="chat-container glass">
                <div className="chat-header">
                    <div className="bot-info">
                        <div className="bot-avatar"><Bot size={24} color="white" /></div>
                        <div>
                            <h3>TravelGenie AI</h3>
                            <span className="status-online">Online</span>
                        </div>
                    </div>
                    <Plane className="header-icon" />
                </div>

                <div className="chat-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`message-wrapper ${msg.sender.toLowerCase()}`}>
                            <div className="avatar">
                                {msg.sender === 'Bot' ? <Bot size={16} /> : <User size={16} />}
                            </div>
                            <div className="message-bubble">{msg.text}</div>
                        </div>
                    ))}
                    {loading && (
                        <div className="message-wrapper bot">
                            <div className="avatar"><Bot size={16} /></div>
                            <div className="message-bubble loading-bubble"><Loader2 className="animate-spin" /></div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>

                <form className="chat-input-area" onSubmit={handleSend}>
                    <input
                        type="text"
                        placeholder="Type your travel query here..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={loading}
                    />
                    <button type="submit" className="send-btn" disabled={loading || !input.trim()}>
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chatbot;
