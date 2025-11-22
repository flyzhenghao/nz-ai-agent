import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { RiMoreLine, RiEmotionHappyLine, RiAddCircleLine, RiMicLine } from 'react-icons/ri';
import './ChatDetail.css';

const MOCK_MESSAGES = [
    { id: 1, type: 'received', text: 'Hello! How are you?', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
    { id: 2, type: 'sent', text: 'I am good, thanks! working on the WeChat clone.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me' },
    { id: 3, type: 'received', text: 'That sounds cool. Is it using React?', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
    { id: 4, type: 'sent', text: 'Yes, React + Vite.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me' },
];

const ChatDetail = () => {
    const { id } = useParams();
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;
        const newMessage = {
            id: messages.length + 1,
            type: 'sent',
            text: inputValue,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me'
        };
        setMessages([...messages, newMessage]);
        setInputValue('');
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="chat-detail-container">
            <NavBar
                title={`Chat ${id}`}
                showBack={true}
                rightIcons={[<RiMoreLine className="nav-icon" />]}
            />

            <div className="message-list">
                {messages.map((msg) => (
                    <div key={msg.id} className={`message-item ${msg.type}`}>
                        <img src={msg.avatar} alt="avatar" className="message-avatar" />
                        <div className="message-bubble">
                            {msg.text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
                <RiMicLine className="chat-action-icon" />
                <input
                    type="text"
                    className="chat-input"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <RiEmotionHappyLine className="chat-action-icon" />
                <RiAddCircleLine className="chat-action-icon" />
            </div>
        </div>
    );
};

export default ChatDetail;
