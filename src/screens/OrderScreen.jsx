import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import {
    useGetOrderDetailsQuery,
    useDeliverOrderMutation,
    useGetPaypalClientIdQuery,
    usePayOrderMutation,
    useUpdateOrderStatusMutation,
    useProcessOrderReturnMutation
} from '../slices/ordersApiSlice';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './OrderScreen.css';

const OrderScreen = () => {
    const { id: orderId } = useParams();
    const { addToast } = useToast();

    const { data: order, isLoading, error, refetch } = useGetOrderDetailsQuery(orderId);

    const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();
    const [updateOrderStatus, { isLoading: loadingStatusUpdate }] = useUpdateOrderStatusMutation();
    const [processOrderReturn, { isLoading: loadingReturnProcess }] = useProcessOrderReturnMutation();
    const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();

    const EXPECTED_STAGES = ['Placed', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];

    // Admin state
    const [adminStatus, setAdminStatus] = useState('Confirmed');
    const [adminLocation, setAdminLocation] = useState('');
    const [adminDesc, setAdminDesc] = useState('');

    const { data: paypal, isLoading: loadingPayPal, error: errorPayPal } = useGetPaypalClientIdQuery();

    const { userInfo } = useSelector((state) => state.auth);

    const deliverHandler = async () => {
        try {
            await deliverOrder(orderId);
            refetch();
            addToast('Order delivered', 'success');
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    }

    const handleStatusUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateOrderStatus({
                orderId,
                statusData: {
                    status: adminStatus,
                    location: adminLocation,
                    description: adminDesc
                }
            }).unwrap();
            refetch();
            addToast(`Order marked as ${adminStatus}`, 'success');
            setAdminLocation('');
            setAdminDesc('');
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    }

    const handleReturnProcess = async (action) => {
        try {
            await processOrderReturn({
                orderId,
                actionData: { action }
            }).unwrap();
            refetch();
            addToast(`Return ${action}d successfully`, 'success');
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    }

    const onApprove = async (data, actions) => {
        return actions.order.capture().then(async function (details) {
            try {
                await payOrder({ orderId, details });
                refetch();
                addToast('Payment successful', 'success');
            } catch (err) {
                addToast(err?.data?.message || err.error, 'error');
            }
        });
    }

    const onError = (err) => {
        addToast(err.message, 'error');
    }

    const createOrder = (data, actions) => {
        return actions.order.create({
            purchase_units: [
                {
                    amount: {
                        value: order.totalPrice,
                    },
                },
            ],
        });
    }

    return isLoading ? (
        <h2>Loading...</h2>
    ) : error ? (
        <div className="error-message">{error?.data?.message || error.error}</div>
    ) : (
        <div className="order-container">
            <h1>Order {order._id}</h1>
            <div className="order-content">
                <div className="order-main">
                    <div className="list-group-item">
                        <h2>Shipping</h2>
                        <p>
                            <strong>Name: </strong> {order.user.name}
                        </p>
                        <p>
                            <strong>Email: </strong> {order.user.email}
                        </p>
                        <p>
                            <strong>Address: </strong>
                            {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                        {order.isDelivered ? (
                            <div className="alert-success">Delivered on {order.deliveredAt}</div>
                        ) : (
                            <div className="alert-danger">Not Delivered</div>
                        )}
                    </div>

                    <div className="list-group-item">
                        <h2>Payment Method</h2>
                        <p>
                            <strong>Method: </strong>
                            {order.paymentMethod}
                        </p>
                        {order.isPaid ? (
                            <div className="alert-success">Paid on {order.paidAt}</div>
                        ) : (
                            <div className="alert-danger">Not Paid</div>
                        )}
                    </div>

                    <div className="list-group-item" style={{ padding: '1.5rem', border: '1px solid var(--light-border)', borderRadius: 'var(--radius)', marginBottom: '1.5rem', backgroundColor: 'var(--white)' }}>
                        <h2 style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            Order Status Timeline
                        </h2>

                        <div className="tracking-timeline-container" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1rem', margin: '1rem 0' }}>
                            <div className="tracking-timeline" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {EXPECTED_STAGES.map((stage, index) => {
                                    const historicalMatch = order.trackingTimeline?.find(t => t.status === stage);

                                    if (!historicalMatch && order.currentStatus !== stage && index > EXPECTED_STAGES.indexOf(order.currentStatus)) return null;

                                    return (
                                        <div key={stage} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', opacity: historicalMatch ? 1 : 0.5 }}>
                                            <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: historicalMatch ? 'var(--success)' : '#e2e8f0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                {historicalMatch ? '✓' : index + 1}
                                            </div>
                                            <div>
                                                <h4 style={{ margin: '0 0 0.2rem 0' }}>{stage}</h4>
                                                {historicalMatch && (
                                                    <>
                                                        <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block' }}>{new Date(historicalMatch.timestamp).toLocaleString()}</span>
                                                        <span style={{ fontSize: '0.85rem', display: 'block' }}>{historicalMatch.description}</span>
                                                        {historicalMatch.location && <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>📍 {historicalMatch.location}</span>}
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="list-group-item">
                        <h2>Order Items</h2>
                        {order.orderItems.length === 0 ? (
                            <p>Order is empty</p>
                        ) : (
                            <div className="order-items-list">
                                {order.orderItems.map((item, index) => (
                                    <div key={index} className="order-item">
                                        <div className="item-image">
                                            <img src={item.image} alt={item.name} />
                                        </div>
                                        <div className="item-name">
                                            <Link to={`/product/${item.product}`}>
                                                {item.name}
                                            </Link>
                                        </div>
                                        <div className="item-calc">
                                            {item.qty} x ₹{item.price} = ₹{(item.qty * item.price).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="order-summary">
                    <div className="card summary-card">
                        <h2>Order Summary</h2>
                        <div className="summary-row">
                            <span>Items</span>
                            <span>₹{order.itemsPrice}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>₹{order.shippingPrice}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax</span>
                            <span>₹{order.taxPrice}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>₹{order.totalPrice}</span>
                        </div>

                        {!order.isPaid && (
                            <div className="list-group-item">
                                {loadingPay && <p>Loading...</p>}
                                {loadingPayPal ? <p>Loading PayPal...</p> : (
                                    <PayPalScriptProvider options={{ "client-id": paypal, currency: "INR" }}>
                                        <PayPalButtons
                                            createOrder={createOrder}
                                            onApprove={onApprove}
                                            onError={onError}
                                        />
                                    </PayPalScriptProvider>
                                )}
                            </div>
                        )}

                        {order.isDelivered ? (
                            <div className="alert-success">Delivered on {order.deliveredAt}</div>
                        ) : (
                            <form onSubmit={handleStatusUpdate} className="list-group-item" style={{ background: '#f8fafc', padding: '1.5rem', marginTop: '1rem', border: '1px dashed #6366f1', borderRadius: '8px' }}>
                                <h3 style={{ marginBottom: '1rem', color: '#6366f1' }}>🛠️ Admin: Logistics Update</h3>

                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Update Stage to:</label>
                                    <select
                                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '4px' }}
                                        value={adminStatus}
                                        onChange={(e) => setAdminStatus(e.target.value)}
                                    >
                                        <option value="Confirmed">Confirmed</option>
                                        <option value="Packed">Packed</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Out for Delivery">Out for Delivery</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <input
                                        type="text"
                                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '4px' }}
                                        placeholder="Current Location Center (Optional)"
                                        value={adminLocation}
                                        onChange={(e) => setAdminLocation(e.target.value)}
                                    />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <input
                                        type="text"
                                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '4px' }}
                                        placeholder="Message / Description (Optional)"
                                        value={adminDesc}
                                        onChange={(e) => setAdminDesc(e.target.value)}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    fullWidth
                                    loading={loadingStatusUpdate}
                                    style={{ marginTop: '0.5rem' }}
                                >
                                    Publish Network Update
                                </Button>
                            </form>
                        )}

                        {order.returnStatus !== 'Not Requested' && (
                            <div className="list-group-item" style={{ background: '#fffbeb', padding: '1.5rem', marginTop: '1rem', border: '1px solid #fde68a', borderRadius: '8px' }}>
                                <h3 style={{ marginBottom: '1rem', color: '#d97706' }}>🔄 Return Management</h3>
                                <p style={{ marginBottom: '0.5rem' }}><strong>Current Status:</strong> {order.returnStatus}</p>
                                <p style={{ marginBottom: '1rem' }}><strong>Customer Reason:</strong> {order.returnReason}</p>

                                {order.returnStatus === 'Return Requested' && (
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <Button
                                            onClick={() => handleReturnProcess('approve')}
                                            disabled={loadingReturnProcess}
                                            style={{ flex: 1, backgroundColor: 'var(--success)', borderColor: 'var(--success)', color: 'white' }}
                                        >
                                            Approve Return
                                        </Button>
                                        <Button
                                            onClick={() => handleReturnProcess('reject')}
                                            disabled={loadingReturnProcess}
                                            style={{ flex: 1, backgroundColor: 'var(--danger)', borderColor: 'var(--danger)', color: 'white' }}
                                        >
                                            Reject
                                        </Button>
                                    </div>
                                )}

                                {order.returnStatus === 'Return Approved' && (
                                    <Button
                                        onClick={() => handleReturnProcess('refund')}
                                        disabled={loadingReturnProcess}
                                        fullWidth
                                        style={{ backgroundColor: '#10b981', borderColor: '#10b981', color: 'white' }}
                                    >
                                        Process Refund (Rs. {order.totalPrice})
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderScreen;
