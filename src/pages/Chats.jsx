import React from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import ChatItem from '../components/ChatItem';
import { RiAddCircleLine, RiSearchLine } from 'react-icons/ri';

const MOCK_CHATS = [
    {
        id: 1,
        name: 'Team Alpha',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TeamAlpha',
        lastMessage: 'Alice: Hey everyone, meeting at 3 PM?',
        time: '14:30'
    },
    {
        id: 2,
        name: 'John Doe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        lastMessage: 'Sent a photo',
        time: 'Yesterday'
    },
    {
        id: 3,
        name: 'Product Design',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Design',
        lastMessage: 'New mockups are ready for review.',
        time: 'Yesterday'
    },
    {
        id: 4,
        name: 'Mom',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mom',
        lastMessage: 'Call me when you are free.',
        time: 'Tuesday'
    },
    {
        id: 5,
        name: 'WeChat Team',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=WeChat',
        lastMessage: 'Welcome to WeChat!',
        time: 'Monday'
    }
];

const Chats = () => {
    const navigate = useNavigate();

    return (
        <div className="page-container" style={{ paddingTop: '50px' }}>
            <NavBar
                title="WeChat"
                rightIcons={[
                    <RiSearchLine className="nav-icon" />,
                    <RiAddCircleLine className="nav-icon" />
                ]}
            />
            <div className="chat-list">
                {MOCK_CHATS.map(chat => (
                    <ChatItem
                        key={chat.id}
                        chat={chat}
                        onClick={() => navigate(`/chat/${chat.id}`)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Chats;
