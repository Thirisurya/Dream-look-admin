import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetOrdersQuery } from '../slices/ordersApiSlice';
import { FaTimes, FaCheck, FaSearch, FaEye } from 'react-icons/fa';
import Button from '../components/ui/Button';
import './AdminScreen.css';

const OrderListScreen = () => {
    const { data: orders, isLoading, error } = useGetOrdersQuery();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [sortFilter, setSortFilter] = useState('latest');

    let filteredOrders = orders?.filter((order) => {
        const matchesSearch = order._id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              (order.user && order.user.name.toLowerCase().includes(searchTerm.toLowerCase()));
                              
        const matchesStatus = statusFilter === '' ||
                              (statusFilter === 'paid' && order.isPaid) ||
                              (statusFilter === 'unpaid' && !order.isPaid) ||
                              (statusFilter === 'delivered' && order.isDelivered);
                              
        return matchesSearch && matchesStatus;
    }) || [];
    
    // Sort logic
    filteredOrders = [...filteredOrders].sort((a, b) => {
        if (sortFilter === 'oldest') {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }
        return new Date(b.createdAt) - new Date(a.createdAt); // latest by default
    });

    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>Order Management</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>View and manage customer orders</p>
                </div>
            </div>

            <div className="filter-bar">
                <div style={{ position: 'relative', flex: 1, maxWidth: '300px' }}>
                    <FaSearch style={{ position: 'absolute', left: '12px', top: '10px', color: '#94a3b8' }} />
                    <input 
                        type="text" 
                        placeholder="Search by Order ID or User..." 
                        className="search-input" 
                        style={{ paddingLeft: '2.5rem', width: '100%', boxSizing: 'border-box' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">All Statuses</option>
                    <option value="paid">Paid</option>
                    <option value="unpaid">Unpaid</option>
                    <option value="delivered">Delivered</option>
                </select>
                <select className="filter-select" value={sortFilter} onChange={(e) => setSortFilter(e.target.value)}>
                    <option value="latest">Sort: Latest</option>
                    <option value="oldest">Sort: Oldest</option>
                </select>
            </div>

            {isLoading ? (
                <div className="loading-spinner">Loading orders...</div>
            ) : error ? (
                <div className="error-message">{error?.data?.message || error.error}</div>
            ) : (
                <div className="table-card table-responsive">
                    <div className="table-card-header">
                        <h2>Recent Orders</h2>
                        <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{filteredOrders.length} Orders</span>
                    </div>
                    <table className="table" style={{ minWidth: '800px' }}>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Payment</th>
                                <th>Delivery</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order) => (
                                <tr key={order._id}>
                                    <td style={{ fontWeight: '500', color: '#0f172a' }}>#{order._id.substring(18, 24)}</td>
                                    <td>
                                        <div style={{ fontWeight: '500', color: '#0f172a' }}>{order.user?.name || 'Unknown User'}</div>
                                    </td>
                                    <td style={{ color: '#64748b' }}>{order.createdAt.substring(0, 10)}</td>
                                    <td className="product-revenue">₹{order.totalPrice.toFixed(2)}</td>
                                    <td>
                                        {order.isPaid ? (
                                            <span className="badge badge-success">Paid</span>
                                        ) : (
                                            <span className="badge badge-danger">Unpaid</span>
                                        )}
                                    </td>
                                    <td>
                                        {order.isDelivered ? (
                                            <span className="badge badge-info">Delivered</span>
                                        ) : (
                                            <span className="badge badge-warning">Pending</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <Link to={`/admin/order/${order._id}`} className="icon-btn icon-btn-view" title="View Details">
                                                <FaEye />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default OrderListScreen;
