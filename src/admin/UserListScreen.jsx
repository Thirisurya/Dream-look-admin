import React, { useState } from 'react';
import { FaTrash, FaEdit, FaCheck, FaTimes, FaBan, FaUnlock, FaSearch } from 'react-icons/fa';
import { useGetUsersQuery, useDeleteUserMutation, useBlockUserMutation } from '../slices/usersApiSlice';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import './AdminScreen.css';

const UserListScreen = () => {
    const { data: users, refetch, isLoading, error } = useGetUsersQuery();
    const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();
    const [blockUser, { isLoading: loadingBlock }] = useBlockUserMutation();
    const { addToast } = useToast();

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const openDeleteModal = (user) => {
        setUserToDelete(user);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (userToDelete) {
            try {
                await deleteUser(userToDelete._id);
                addToast('User deleted successfully', 'success');
                refetch();
                setDeleteModalOpen(false);
            } catch (err) {
                addToast(err?.data?.message || err.error, 'error');
            }
        }
    };

    const blockHandler = async (id) => {
        try {
            const res = await blockUser(id).unwrap();
            addToast(res.message, 'success');
            refetch();
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    };

    const filteredUsers = users?.filter((user) => {
        // Text Match
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              user.email.toLowerCase().includes(searchTerm.toLowerCase());
        
        // Role Match
        const matchesRole = roleFilter === '' || 
                            (roleFilter === 'admin' && user.isAdmin) || 
                            (roleFilter === 'customer' && !user.isAdmin);
                            
        // Status Match
        const matchesStatus = statusFilter === '' || 
                              (statusFilter === 'blocked' && user.isBlocked) || 
                              (statusFilter === 'active' && !user.isBlocked);
                              
        return matchesSearch && matchesRole && matchesStatus;
    }) || [];

    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>User Management</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Manage customers, admins, and account statuses</p>
                </div>
            </div>

            <div className="filter-bar">
                <div style={{ position: 'relative', flex: 1, maxWidth: '300px' }}>
                    <FaSearch style={{ position: 'absolute', left: '12px', top: '10px', color: '#94a3b8' }} />
                    <input 
                        type="text" 
                        placeholder="Search users..." 
                        className="search-input" 
                        style={{ paddingLeft: '2.5rem', width: '100%', boxSizing: 'border-box' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select className="filter-select" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
                    <option value="">All Roles</option>
                    <option value="admin">Admins</option>
                    <option value="customer">Customers</option>
                </select>
                <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                </select>
            </div>

            {isLoading ? (
                <div className="loading-spinner">Loading users...</div>
            ) : error ? (
                <div className="error-message">{error?.data?.message || error.error}</div>
            ) : (
                <div className="table-card table-responsive">
                    <div className="table-card-header">
                        <h2>All Users</h2>
                        <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{filteredUsers.length} Users</span>
                    </div>
                    <table className="table" style={{ minWidth: '800px' }}>
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Contact</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Last Login</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user._id}>
                                    <td className="td-product">
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            backgroundColor: user.isAdmin ? '#3b82f6' : '#e2e8f0',
                                            color: user.isAdmin ? 'white' : '#475569',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 'bold',
                                            fontSize: '1rem'
                                        }}>
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="product-name-bold">{user.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{user._id.substring(18, 24)}</div>
                                        </div>
                                    </td>
                                    <td>
                                        <a href={`mailto:${user.email}`} style={{ color: '#0f172a', textDecoration: 'none' }}>
                                            {user.email}
                                        </a>
                                    </td>
                                    <td>
                                        {user.isAdmin ? (
                                            <span className="badge" style={{ background: '#dbeafe', color: '#1e40af' }}>Admin</span>
                                        ) : (
                                            <span className="badge" style={{ background: '#f1f5f9', color: '#475569' }}>Customer</span>
                                        )}
                                    </td>
                                    <td>
                                        {user.isBlocked ? (
                                            <span className="badge badge-danger">Blocked</span>
                                        ) : (
                                            <span className="badge badge-success">Active</span>
                                        )}
                                    </td>
                                    <td style={{ color: '#64748b', fontSize: '0.9rem' }}>
                                        {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <Link to={`/admin/user/${user._id}/edit`} className="icon-btn icon-btn-edit" title="Edit User">
                                                <FaEdit />
                                            </Link>
                                            {!user.isAdmin && (
                                                <button
                                                    className="icon-btn"
                                                    disabled={loadingBlock}
                                                    onClick={() => blockHandler(user._id)}
                                                    style={{ 
                                                        color: user.isBlocked ? '#10b981' : '#f59e0b',
                                                        background: user.isBlocked ? '#ecfdf5' : '#fef3c7'
                                                    }}
                                                    title={user.isBlocked ? "Unblock User" : "Block User"}
                                                >
                                                    {user.isBlocked ? <FaUnlock /> : <FaBan />}
                                                </button>
                                            )}
                                            <button
                                                className="icon-btn icon-btn-delete"
                                                onClick={() => openDeleteModal(user)}
                                                disabled={loadingDelete}
                                                title="Delete User"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Delete User"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
                        <Button variant="accent" onClick={confirmDelete} loading={loadingDelete}>Delete</Button>
                    </>
                }
            >
                <p>Are you sure you want to delete user <strong>{userToDelete?.name}</strong>? This action cannot be undone.</p>
            </Modal>
        </div>
    );
};

export default UserListScreen;
