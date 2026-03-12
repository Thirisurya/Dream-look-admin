import React from 'react';
import { FaTruck } from 'react-icons/fa';
import './AnnouncementBar.css';

const AnnouncementBar = () => {
    return (
        <div className="announcement-bar">
            <div className="container announcement-content">
                <FaTruck className="truck-icon" />
                <span>FREE SHIPPING on all orders above ₹599</span>
            </div>
        </div>
    );
};

export default AnnouncementBar;
