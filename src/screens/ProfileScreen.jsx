import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { FaTimes, FaEdit, FaCheck } from 'react-icons/fa';
import { useProfileMutation } from '../slices/usersApiSlice';
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice';
import { setCredentials } from '../slices/authSlice';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './ProfileScreen.css';

const ProfileSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: Yup.string().oneOf([Yup.ref('password'), null], 'Passwords must match'),
});

const ProfileScreen = () => {
    // UI State
    const [isEditing, setIsEditing] = useState(false);

    const dispatch = useDispatch();
    const { userInfo } = useSelector((state) => state.auth);
    const { addToast } = useToast();

    const [updateProfile, { isLoading: loadingUpdateProfile }] = useProfileMutation();
    const { data: orders, isLoading: loadingOrders, error: errorOrders } = useGetMyOrdersQuery();

    const submitHandler = async (values) => {
        try {
            const res = await updateProfile({
                _id: userInfo._id,
                name: values.name,
                email: values.email,
                password: values.password,
            }).unwrap();
            dispatch(setCredentials({ ...res }));
            addToast('Profile updated successfully', 'success');
            setIsEditing(false);
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    };

    const initialValues = {
        name: userInfo?.name || '',
        email: userInfo?.email || '',
        password: '',
        confirmPassword: '',
    };

    return (
        <div className="profile-container">
            <div className="profile-form-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>User Profile</h2>
                    {!isEditing && (
                        <Button variant="ghost" onClick={() => setIsEditing(true)}>
                            <FaEdit /> Edit
                        </Button>
                    )}
                </div>

                {isEditing ? (
                    <Formik
                        initialValues={initialValues}
                        validationSchema={ProfileSchema}
                        onSubmit={submitHandler}
                        enableReinitialize
                    >
                        {({ isSubmitting, isValid, dirty, resetForm }) => (
                            <Form>
                                <FormField
                                    label="Name"
                                    name="name"
                                    placeholder="Enter name"
                                />
                                <FormField
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    placeholder="Enter email"
                                />
                                <FormField
                                    label="New Password"
                                    name="password"
                                    type="password"
                                    placeholder="Leave blank to keep current password"
                                />
                                <FormField
                                    label="Confirm New Password"
                                    name="confirmPassword"
                                    type="password"
                                    placeholder="Confirm new password"
                                />

                                <div className="button-group" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        onClick={() => {
                                            setIsEditing(false);
                                            resetForm();
                                        }}
                                        fullWidth
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="primary"
                                        loading={loadingUpdateProfile || isSubmitting}
                                        disabled={loadingUpdateProfile || isSubmitting}
                                        fullWidth
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                ) : (
                    <div className="profile-details">
                        <div className="detail-item" style={{ marginBottom: '1rem' }}>
                            <label style={{ color: 'var(--color-text-light)', fontSize: 'var(--text-sm)' }}>Name</label>
                            <p style={{ fontSize: 'var(--text-lg)', fontWeight: '500' }}>{userInfo?.name}</p>
                        </div>
                        <div className="detail-item" style={{ marginBottom: '1rem' }}>
                            <label style={{ color: 'var(--color-text-light)', fontSize: 'var(--text-sm)' }}>Email</label>
                            <p style={{ fontSize: 'var(--text-lg)' }}>{userInfo?.email}</p>
                        </div>
                        <div className="detail-item">
                            <label style={{ color: 'var(--color-text-light)', fontSize: 'var(--text-sm)' }}>Password</label>
                            <p>********</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="profile-orders-section">
                <h2>My Orders</h2>
                {loadingOrders ? (
                    <div className="loading-spinner">Loading...</div>
                ) : errorOrders ? (
                    <div className="error-message">{errorOrders?.data?.message || errorOrders.error}</div>
                ) : orders.length === 0 ? (
                    <div className="info-message">You have no orders yet.</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>DATE</th>
                                    <th>TOTAL</th>
                                    <th>PAID</th>
                                    <th>DELIVERED</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order._id}>
                                        <td className="text-secondary">{order._id.substring(0, 10)}...</td>
                                        <td>{order.createdAt.substring(0, 10)}</td>
                                        <td>${order.totalPrice}</td>
                                        <td>
                                            {order.isPaid ? (
                                                <span style={{ color: 'var(--color-success)', fontWeight: 'bold' }}>
                                                    {order.paidAt.substring(0, 10)}
                                                </span>
                                            ) : (
                                                <FaTimes style={{ color: 'var(--color-error)' }} />
                                            )}
                                        </td>
                                        <td>
                                            {order.isDelivered ? (
                                                <span style={{ color: 'var(--color-success)', fontWeight: 'bold' }}>
                                                    {order.deliveredAt.substring(0, 10)}
                                                </span>
                                            ) : (
                                                <FaTimes style={{ color: 'var(--color-error)' }} />
                                            )}
                                        </td>
                                        <td>
                                            <Link to={`/order/${order._id}`}>
                                                <Button variant="secondary" size="sm">Details</Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileScreen;
