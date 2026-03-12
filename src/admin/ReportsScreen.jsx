import React from 'react';
import './AdminScreen.css';
import { FaFileAlt, FaDownload } from 'react-icons/fa';
import { useGetOrdersQuery } from '../slices/ordersApiSlice';
import { useGetUsersQuery } from '../slices/usersApiSlice';

const ReportsScreen = () => {
    const { data: orders, isLoading: loadingOrders } = useGetOrdersQuery();
    const { data: users, isLoading: loadingUsers } = useGetUsersQuery();

    const downloadCSV = (dataStr, filename) => {
        const blob = new Blob([dataStr], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExportOrders = () => {
        if (!orders) return;
        const headers = ['Order ID', 'Date', 'Customer Name', 'Total Amount', 'Status', 'Payment Method'];
        const rows = orders.map(order => [
            order._id,
            new Date(order.createdAt).toLocaleDateString(),
            order.user?.name || 'Unknown',
            order.totalPrice,
            order.currentStatus,
            order.paymentMethod,
        ]);
        
        let csvContent = [headers.join(',')]
            .concat(rows.map(e => e.map(item => `"${item}"`).join(',')))
            .join('\n');
            
        downloadCSV(csvContent, 'dreamlook-orders-report.csv');
    };

    const handleExportUsers = () => {
        if (!users) return;
        const headers = ['User ID', 'Name', 'Email', 'Role', 'Reward Points', 'Joined Date'];
        const rows = users.map(user => [
            user._id,
            user.name,
            user.email,
            user.isAdmin ? 'Admin' : 'Customer',
            user.rewardPoints || 0,
            new Date(user.createdAt).toLocaleDateString(),
        ]);
        
        let csvContent = [headers.join(',')]
            .concat(rows.map(e => e.map(item => `"${item}"`).join(',')))
            .join('\n');
            
        downloadCSV(csvContent, 'dreamlook-users-database.csv');
    };

    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>Financial Reports</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Generate and export your store's data.</p>
                </div>
            </div>

            <div className="table-card" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
                <FaFileAlt style={{ fontSize: '4rem', color: '#94a3b8', marginBottom: '1rem' }} />
                <h2 style={{ color: '#0f172a', marginBottom: '0.5rem' }}>Data Export Station</h2>
                <p style={{ color: '#64748b', maxWidth: '500px', margin: '0 auto', marginBottom: '1.5rem' }}>
                    Generate detailed order histories, tax reports, and full user databases instantly.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <button 
                        onClick={handleExportOrders}
                        disabled={loadingOrders}
                        className="badge badge-success cursor-pointer hover:bg-green-700 transition" 
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', fontSize: '1rem' }}
                    >
                        <FaDownload /> {loadingOrders ? 'Loading...' : 'Global Orders Report (.CSV)'}
                    </button>
                    <button 
                        onClick={handleExportUsers}
                        disabled={loadingUsers}
                        className="badge cursor-pointer hover:bg-gray-300 transition" 
                        style={{ background: '#e2e8f0', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', fontSize: '1rem' }}
                    >
                        <FaDownload /> {loadingUsers ? 'Loading...' : 'User Database (.CSV)'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReportsScreen;
