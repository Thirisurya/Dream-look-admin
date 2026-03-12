import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
    FaTachometerAlt, 
    FaBoxOpen, 
    FaShoppingCart, 
    FaUsers, 
    FaChartPie,
    FaWarehouse,
    FaUndo,
    FaFileAlt,
    FaCog
} from 'react-icons/fa';
import './AdminSidebar.css';

const AdminSidebar = ({ isOpen, toggleSidebar }) => {
    return (
        <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-brand">
                <div className="brand-logo">DL</div>
                <h2>Dream Look</h2>
                <div className="sidebar-close" onClick={toggleSidebar}>&times;</div>
            </div>
            <nav className="sidebar-nav">
                <div className="nav-section-title">Main Menu</div>
                
                <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaTachometerAlt /> <span>Dashboard</span>
                </NavLink>
                <NavLink to="/admin/productlist" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaBoxOpen /> <span>Products</span>
                </NavLink>
                <NavLink to="/admin/orderlist" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaShoppingCart /> <span>Orders</span>
                </NavLink>
                <NavLink to="/admin/userlist" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaUsers /> <span>Users</span>
                </NavLink>
                
                <div className="sidebar-divider"></div>
                <div className="nav-section-title">Insights & Management</div>

                <NavLink to="/admin/analytics" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaChartPie /> <span>Analytics</span>
                </NavLink>
                <NavLink to="/admin/inventory" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaWarehouse /> <span>Inventory</span>
                </NavLink>
                <NavLink to="/admin/returns" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaUndo /> <span>Returns</span>
                </NavLink>
                <NavLink to="/admin/reports" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaFileAlt /> <span>Reports</span>
                </NavLink>
                
                <div className="sidebar-divider"></div>
                
                <NavLink to="/admin/settings" className={({ isActive }) => isActive ? 'active' : ''}>
                    <FaCog /> <span>Settings</span>
                </NavLink>
            </nav>
            <div className="sidebar-footer">
                <div className="admin-user-info">
                    <div className="admin-avatar">A</div>
                    <div>
                        <p className="admin-name">Admin User</p>
                        <p className="admin-role">Super Admin</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default AdminSidebar;
