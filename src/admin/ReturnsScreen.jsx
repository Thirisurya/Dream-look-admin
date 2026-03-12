import React from 'react';
import { Link } from 'react-router-dom';
import { useGetOrdersQuery, useProcessOrderReturnMutation } from '../slices/ordersApiSlice';
import { FaUndo, FaEye, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { useToast } from '../components/ui/Toast';
import './AdminScreen.css';

const ReturnsScreen = () => {
    const { data: orders, isLoading, error, refetch } = useGetOrdersQuery();
    const [processReturn] = useProcessOrderReturnMutation();
    const { addToast } = useToast();

    if (isLoading) return <div className="loading-spinner">Loading returns...</div>;
    if (error) return <div className="error-message">Error loading returns</div>;

    const returnOrders = orders?.filter(order => order.returnStatus && order.returnStatus !== 'Not Requested') || [];

    const handleProcessReturn = async (orderId, action) => {
        try {
            await processReturn({ orderId, actionData: { action } }).unwrap();
            addToast(`Return ${action}d successfully`, 'success');
            refetch();
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    }

    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>Refunds & Returns</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Process customer RMAs and returns.</p>
                </div>
            </div>

            {returnOrders.length === 0 ? (
                 <div className="table-card" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
                    <FaUndo style={{ fontSize: '4rem', color: '#94a3b8', marginBottom: '1rem' }} />
                    <h2 style={{ color: '#0f172a', marginBottom: '0.5rem' }}>No Returns Requested</h2>
                    <p style={{ color: '#64748b', maxWidth: '500px', margin: '0 auto' }}>
                        There are currently no active return requests to process. You're all caught up!
                    </p>
                </div>
            ) : (
                <div className="table-card table-responsive" style={{ marginTop: '2rem' }}>
                    <div className="table-card-header">
                        <h2>Pending Returns ({returnOrders.length})</h2>
                    </div>
                    <table className="table" style={{ minWidth: '800px' }}>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Request Date</th>
                                <th>Return Reason</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {returnOrders.map((order) => (
                                <tr key={order._id}>
                                    <td style={{ fontWeight: '500', color: '#0f172a' }}>#{order._id.substring(18, 24)}</td>
                                    <td>
                                        <div style={{ fontWeight: '500', color: '#0f172a' }}>{order.user?.name || 'Unknown User'}</div>
                                    </td>
                                    <td style={{ color: '#64748b' }}>
                                        {/* Look for matching timeline entry */}
                                        {new Date(order.trackingTimeline.find(t => t.status === 'Return Requested')?.timestamp || Date.now()).toLocaleDateString()}
                                    </td>
                                    <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {order.returnReason}
                                    </td>
                                    <td>
                                        <span className={`badge ${order.returnStatus === 'Return Requested' ? 'badge-warning' : order.returnStatus === 'Return Approved' ? 'badge-info' : order.returnStatus === 'Refunded' ? 'badge-success' : 'badge-danger'}`}>
                                            {order.returnStatus}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <Link to={`/admin/order/${order._id}`} className="icon-btn icon-btn-view" title="View Order">
                                                <FaEye />
                                            </Link>
                                            {order.returnStatus === 'Return Requested' && (
                                                <>
                                                    <button onClick={() => handleProcessReturn(order._id, 'approve')} className="icon-btn icon-btn-view" style={{color: '#10b981'}} title="Approve Return">
                                                        <FaCheckCircle />
                                                    </button>
                                                    <button onClick={() => handleProcessReturn(order._id, 'reject')} className="icon-btn icon-btn-delete" title="Reject Return">
                                                        <FaTimesCircle />
                                                    </button>
                                                </>
                                            )}
                                            {order.returnStatus === 'Return Approved' && (
                                                 <button onClick={() => handleProcessReturn(order._id, 'refund')} className="btn btn-sm btn-primary" title="Process Refund" style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                                    Refund
                                                 </button>
                                            )}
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

export default ReturnsScreen;
