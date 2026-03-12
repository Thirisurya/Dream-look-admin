import React from 'react';
import './AdminScreen.css';
import { FaStore, FaLock, FaPalette, FaCreditCard } from 'react-icons/fa';

const SettingsScreen = () => {
    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>Store Settings</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Global configuration for Dream Look Admin.</p>
                </div>
            </div>

            <div className="tables-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                <div className="table-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <FaStore style={{ color: '#3b82f6', fontSize: '1.5rem' }} />
                        <h3 style={{ margin: 0, color: '#0f172a' }}>General</h3>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Update store name, email address, timezone, and basic contact information.</p>
                    <button className="badge" style={{ background: '#f1f5f9', color: '#475569', cursor: 'pointer' }}>Manage Details</button>
                </div>

                <div className="table-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <FaLock style={{ color: '#ef4444', fontSize: '1.5rem' }} />
                        <h3 style={{ margin: 0, color: '#0f172a' }}>Security & Auth</h3>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Setup 2FA, configure super-admin accounts, and monitor login logs.</p>
                    <button className="badge" style={{ background: '#f1f5f9', color: '#475569', cursor: 'pointer' }}>Security Settings</button>
                </div>

                <div className="table-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <FaCreditCard style={{ color: '#22c55e', fontSize: '1.5rem' }} />
                        <h3 style={{ margin: 0, color: '#0f172a' }}>Payments</h3>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Manage PayPal, Stripe, manual bank drops, and checkout variables.</p>
                    <button className="badge" style={{ background: '#f1f5f9', color: '#475569', cursor: 'pointer' }}>Configure Gateways</button>
                </div>

                <div className="table-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <FaPalette style={{ color: '#f59e0b', fontSize: '1.5rem' }} />
                        <h3 style={{ margin: 0, color: '#0f172a' }}>Themes</h3>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Modify storefront UI options, logo assets, and custom CSS injections.</p>
                    <button className="badge" style={{ background: '#f1f5f9', color: '#475569', cursor: 'pointer' }}>Site Design</button>
                </div>
            </div>
        </div>
    );
};

export default SettingsScreen;
