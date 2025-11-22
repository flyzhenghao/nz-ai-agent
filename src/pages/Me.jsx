import React from 'react';
import NavBar from '../components/NavBar';
import { RiSettings3Line, RiEmotionLine, RiWallet3Line, RiArrowRightSLine, RiQrCodeLine } from 'react-icons/ri';
import './Me.css';

const ME_GROUPS = [
    [
        { icon: <RiWallet3Line style={{ color: '#FA9D3B' }} />, label: 'Services' }
    ],
    [
        { icon: <RiEmotionLine style={{ color: '#F6C444' }} />, label: 'Sticker Gallery' }
    ],
    [
        { icon: <RiSettings3Line style={{ color: '#2782D7' }} />, label: 'Settings' }
    ]
];

const Me = () => {
    return (
        <div className="page-container" style={{ paddingTop: '0' }}>
            <div className="me-header">
                <div className="me-profile">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Me"
                        alt="Me"
                        className="me-avatar"
                    />
                    <div className="me-info">
                        <div className="me-name">My Name</div>
                        <div className="me-id">WeChat ID: wxid_123456</div>
                        <div className="me-status">
                            <span className="status-pill">+ Status</span>
                        </div>
                    </div>
                    <div className="me-qr">
                        <RiQrCodeLine className="qr-icon" />
                        <RiArrowRightSLine className="arrow-icon" />
                    </div>
                </div>
            </div>

            <div className="discover-list">
                {ME_GROUPS.map((group, groupIdx) => (
                    <div key={groupIdx} className="discover-group">
                        {group.map((item, itemIdx) => (
                            <div key={itemIdx} className="discover-item">
                                <div className="discover-icon">
                                    {item.icon}
                                </div>
                                <span className="discover-label">{item.label}</span>
                                <div className="discover-arrow"></div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Me;
