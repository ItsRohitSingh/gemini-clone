import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { User, Bot } from 'lucide-react';
import remarkGfm from 'remark-gfm';
import './ChatArea.css';

const MessageBubble = ({ role, text }) => {
    return (
        <div className={`message-bubble ${role}`}>
            <div className="message-icon">
                {role === 'user' ? <User size={24} /> : <div className="gemini-icon"><Bot size={24} /></div>}
            </div>
            <div className="message-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
            </div>
        </div>
    );
};

const ChatArea = ({ messages }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    if (messages.length === 0) {
        return (
            <div className="welcome-container">
                <div className="welcome-text">
                    <span className="gradient-text">Hello, User</span>
                    <br />
                    <span className="sub-text">How can I help you today?</span>
                </div>
                <div className="suggestions">
                    <div className="suggestion-card">
                        <p>Design a database schema</p>
                    </div>
                    <div className="suggestion-card">
                        <p>Explain quantum computing</p>
                    </div>
                    <div className="suggestion-card">
                        <p>Write a python script</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-container">
            {messages.map((msg, index) => (
                <MessageBubble key={index} role={msg.role} text={msg.text} />
            ))}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default ChatArea;
