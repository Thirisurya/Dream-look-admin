import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { FaBars, FaSearch, FaBell, FaEnvelope, FaChevronDown } from 'react-icons/fa';
import './AdminSidebar.css'; 

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="admin-layout">
            <AdminSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

            <div className={`admin-content-wrapper ${sidebarOpen ? 'shifted' : ''}`}>
                <header className="admin-header">
                    <div className="header-left">
                        <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
                            <FaBars />
                        </button>
                        <div className="global-search-container">
                            <FaSearch className="search-icon" />
                            <input type="text" placeholder="Search across dashboard..." className="global-search-input" />
                        </div>
                    </div>
                    
                    <div className="header-right">
                        <div className="header-icon-btn">
                            <FaEnvelope />
                        </div>
                        <div className="header-icon-btn relative">
                            <FaBell />
                            <span className="notification-dot"></span>
                        </div>
                        
                        <div className="header-divider"></div>
                        
                        <div className="header-profile">
                            <div className="header-avatar">A</div>
                            <span className="header-name">Admin</span>
                            <FaChevronDown className="header-dropdown-icon" />
                        </div>
                    </div>
                </header>
                <main className="admin-main">
                    <Outlet />
                </main>
            </div>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}
        </div>
    );
};

export default AdminLayout;
