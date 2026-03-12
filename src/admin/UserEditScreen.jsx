import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useGetUserDetailsQuery, useUpdateUserMutation } from '../slices/usersApiSlice';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './AdminScreen.css';

const UserSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
});

const UserEditScreen = () => {
    const { id: userId } = useParams();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const { data: user, isLoading, error, refetch } = useGetUserDetailsQuery(userId);
    const [updateUser, { isLoading: loadingUpdate }] = useUpdateUserMutation();

    const submitHandler = async (values) => {
        try {
            await updateUser({
                userId,
                name: values.name,
                email: values.email,
                isAdmin: values.isAdmin,
            }).unwrap();
            addToast('User updated successfully', 'success');
            refetch();
            navigate('/admin/userlist');
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    };

    if (isLoading) return <div className="loading-spinner">Loading...</div>;
    if (error) return <div className="error-message">{error?.data?.message || error.error}</div>;

    const initialValues = {
        name: user.name || '',
        email: user.email || '',
        isAdmin: user.isAdmin || false,
    };

    return (
        <div className="admin-container">
            <Link to="/admin/userlist" className="btn-back">
                <Button variant="secondary" size="sm">Go Back</Button>
            </Link>
            <h1>Edit User</h1>

            <Formik
                initialValues={initialValues}
                validationSchema={UserSchema}
                onSubmit={submitHandler}
                enableReinitialize
            >
                {({ isSubmitting, isValid, dirty }) => (
                    <Form style={{ maxWidth: '600px', marginTop: '1rem' }}>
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

                        <div className="ui-input-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
                            <Field
                                type="checkbox"
                                name="isAdmin"
                                id="isAdmin"
                                style={{ width: '1.2rem', height: '1.2rem' }}
                            />
                            <label htmlFor="isAdmin" className="ui-label" style={{ marginBottom: 0, cursor: 'pointer' }}>
                                Is Admin
                            </label>
                        </div>

                        <Button
                            type="submit"
                            fullWidth
                            loading={loadingUpdate || isSubmitting}
                            disabled={loadingUpdate || isSubmitting}
                        >
                            Update User
                        </Button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default UserEditScreen;
