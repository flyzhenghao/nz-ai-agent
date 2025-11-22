import React from 'react';
import NavBar from '../components/NavBar';
import { RiCompass3Line, RiQrScan2Line, RiSearchEyeLine, RiShoppingBag3Line, RiGameLine, RiArticleLine } from 'react-icons/ri';
import { IoMdAperture } from "react-icons/io";
import './Discover.css';

const DISCOVER_GROUPS = [
    [
        { icon: <IoMdAperture style={{ color: '#7586DB' }} />, label: 'Moments' }
    ],
    [
        { icon: <RiQrScan2Line style={{ color: '#3B87F5' }} />, label: 'Scan' },
        { icon: <RiArticleLine style={{ color: '#F6C444' }} />, label: 'Top Stories' }
    ],
    [
        { icon: <RiSearchEyeLine style={{ color: '#F6C444' }} />, label: 'Search' }
    ],
    [
        { icon: <RiShoppingBag3Line style={{ color: '#FA5151' }} />, label: 'Mini Programs' }
    ]
];

const Discover = () => {
    return (
        <div className="page-container" style={{ paddingTop: '50px' }}>
            <NavBar title="Discover" />

            <div className="discover-list">
                {DISCOVER_GROUPS.map((group, groupIdx) => (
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

export default Discover;
