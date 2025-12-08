import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const ChatInput = ({ onSend, disabled }) => {
    const [input, setInput] = useState('');
    const { t } = useLanguage();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSend(input);
            setInput('');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="glass-panel"
            style={{
                padding: '1rem',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'center'
            }}
        >
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('chat.placeholder')}
                disabled={disabled}
                style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    padding: '0.5rem 1rem',
                    fontSize: '1rem',
                    outline: 'none',
                    color: 'var(--text-main)'
                }}
            />
            <button
                type="submit"
                className="btn btn-primary"
                disabled={disabled || !input.trim()}
                style={{
                    width: '3rem',
                    height: '3rem',
                    padding: 0,
                    opacity: disabled || !input.trim() ? 0.5 : 1
                }}
            >
                ➤
            </button>
        </form>
    );
};

export default ChatInput;
