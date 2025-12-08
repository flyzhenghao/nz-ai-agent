import React from 'react';
import { useNavigate } from 'react-router-dom';
import { RiArrowLeftSLine } from 'react-icons/ri';
import './NavBar.css';

const NavBar = ({ title, showBack = false, rightIcons = [] }) => {
    const navigate = useNavigate();

    return (
        <div className="nav-bar">
            <div className="nav-left">
                {showBack && (
                    <RiArrowLeftSLine
                        className="nav-icon"
                        onClick={() => navigate(-1)}
                    />
                )}
            </div>
            <div className="nav-title">{title}</div>
            <div className="nav-right">
                {rightIcons.map((icon, index) => (
                    <div key={index} className="nav-icon-container">
                        {icon}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NavBar;
