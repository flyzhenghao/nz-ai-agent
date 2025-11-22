import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    RiWechatLine, RiWechatFill,
    RiContactsBook2Line, RiContactsBook2Fill,
    RiCompass3Line, RiCompass3Fill,
    RiUserLine, RiUserFill
} from 'react-icons/ri';
import './TabBar.css';

const TabBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { pathname } = location;

    const tabs = [
        {
            key: 'chats',
            path: '/chats',
            label: 'Chats',
            icon: <RiWechatLine className="tab-icon" />,
            activeIcon: <RiWechatFill className="tab-icon" />
        },
        {
            key: 'contacts',
            path: '/contacts',
            label: 'Contacts',
            icon: <RiContactsBook2Line className="tab-icon" />,
            activeIcon: <RiContactsBook2Fill className="tab-icon" />
        },
        {
            key: 'discover',
            path: '/discover',
            label: 'Discover',
            icon: <RiCompass3Line className="tab-icon" />,
            activeIcon: <RiCompass3Fill className="tab-icon" />
        },
        {
            key: 'me',
            path: '/me',
            label: 'Me',
            icon: <RiUserLine className="tab-icon" />,
            activeIcon: <RiUserFill className="tab-icon" />
        }
    ];

    return (
        <div className="tab-bar">
            {tabs.map((tab) => {
                const isActive = pathname === tab.path;
                return (
                    <div
                        key={tab.key}
                        className={`tab-item ${isActive ? 'active' : ''}`}
                        onClick={() => navigate(tab.path)}
                    >
                        {isActive ? tab.activeIcon : tab.icon}
                        <span>{tab.label}</span>
                    </div>
                );
            })}
        </div>
    );
};

export default TabBar;
