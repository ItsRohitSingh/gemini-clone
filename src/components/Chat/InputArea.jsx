import React, { useState, useRef, useEffect } from 'react';
import { Image, Mic, Send } from 'lucide-react';
import './InputArea.css';

const InputArea = ({ onSend }) => {
    const [input, setInput] = useState('');
    const textareaRef = useRef(null);

    const handleInput = (e) => {
        setInput(e.target.value);
        autoResize();
    };

    const autoResize = () => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto'; // Reset height
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    };

    const handleSend = () => {
        if (input.trim()) {
            onSend(input);
            setInput('');
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
                textareaRef.current.focus();
            }
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="input-container">
            <div className="input-box">
                <div className="input-actions-left">
                    <div className="icon-btn">
                        <Image size={24} />
                    </div>
                    <div className="icon-btn">
                        <Mic size={24} />
                    </div>
                </div>

                <textarea
                    ref={textareaRef}
                    placeholder="Enter a prompt here"
                    value={input}
                    onChange={handleInput}
                    onKeyDown={handleKeyDown}
                    rows={1}
                />

                <div className={`send-btn ${input.trim() ? 'active' : ''}`} onClick={handleSend}>
                    <Send size={20} />
                </div>
            </div>
        </div>
    );
};

export default InputArea;
