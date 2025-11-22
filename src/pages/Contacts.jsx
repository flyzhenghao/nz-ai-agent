import React from 'react';
import NavBar from '../components/NavBar';
import { RiUserAddLine, RiSearchLine, RiGroupLine, RiUserFollowLine, RiPriceTag3Line } from 'react-icons/ri';
import './Contacts.css';

const CONTACT_HEADERS = [
    { icon: <RiUserAddLine style={{ background: '#FA9D3B' }} />, label: 'New Friends' },
    { icon: <RiGroupLine style={{ background: '#07C160' }} />, label: 'Group Chats' },
    { icon: <RiPriceTag3Line style={{ background: '#2782D7' }} />, label: 'Tags' },
    { icon: <RiUserFollowLine style={{ background: '#2782D7' }} />, label: 'Official Accounts' },
];

const MOCK_CONTACTS = [
    { index: 'A', names: ['Alice', 'Adam', 'Alex'] },
    { index: 'B', names: ['Bob', 'Brian'] },
    { index: 'C', names: ['Charlie', 'Chris'] },
    { index: 'D', names: ['David', 'Daniel'] },
    { index: 'J', names: ['Jack', 'John', 'Jane'] },
    { index: 'Z', names: ['Zack', 'Zoe'] },
];

const Contacts = () => {
    return (
        <div className="page-container" style={{ paddingTop: '50px' }}>
            <NavBar
                title="Contacts"
                rightIcons={[<RiUserAddLine className="nav-icon" />]}
            />

            <div className="search-bar-container">
                <div className="search-bar">
                    <RiSearchLine className="search-icon" />
                    <span>Search</span>
                </div>
            </div>

            <div className="contact-headers">
                {CONTACT_HEADERS.map((item, idx) => (
                    <div key={idx} className="contact-item">
                        <div className="contact-icon-box">
                            {item.icon}
                        </div>
                        <span className="contact-name">{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="contact-list">
                {MOCK_CONTACTS.map((group) => (
                    <div key={group.index}>
                        <div className="contact-index">{group.index}</div>
                        {group.names.map((name, idx) => (
                            <div key={idx} className="contact-item">
                                <img
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`}
                                    alt={name}
                                    className="contact-avatar"
                                />
                                <span className="contact-name">{name}</span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Contacts;
