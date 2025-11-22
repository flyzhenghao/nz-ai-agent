import React from 'react';
import './ChatItem.css';

const ChatItem = ({ chat, onClick }) => {
    return (
        <div className="chat-item" onClick={onClick}>
            <img src={chat.avatar} alt={chat.name} className="chat-avatar" />
            <div className="chat-content">
                <div className="chat-header">
                    <span className="chat-name">{chat.name}</span>
                    <span className="chat-time">{chat.time}</span>
                </div>
                <div className="chat-message">{chat.lastMessage}</div>
            </div>
        </div>
    );
};

export default ChatItem;
