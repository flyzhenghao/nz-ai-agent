import React from 'react';

const ChatBubble = ({ message, isAi, animate = true }) => {
    return (
        <div
            className={`animate-fade-in`}
            style={{
                display: 'flex',
                justifyContent: isAi ? 'flex-start' : 'flex-end',
                marginBottom: '1rem',
                animationDelay: animate ? '0s' : '0s'
            }}
        >
            <div style={{
                maxWidth: '80%',
                padding: '1rem 1.5rem',
                borderRadius: '1.25rem',
                borderBottomLeftRadius: isAi ? '0.25rem' : '1.25rem',
                borderBottomRightRadius: isAi ? '1.25rem' : '0.25rem',
                background: isAi ? 'white' : 'var(--color-primary)',
                color: isAi ? 'var(--text-main)' : 'white',
                boxShadow: isAi ? 'var(--shadow-sm)' : 'var(--shadow-md)',
                fontSize: '1rem',
                lineHeight: '1.5',
                border: isAi ? '1px solid rgba(0,0,0,0.05)' : 'none'
            }}>
                {message}
            </div>
        </div>
    );
};

export default ChatBubble;
