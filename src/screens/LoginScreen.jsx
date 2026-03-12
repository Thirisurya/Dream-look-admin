import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useLoginMutation } from '../slices/usersApiSlice';
import { setCredentials, logout } from '../slices/authSlice';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './AuthScreen.css'; // Import the new premium stylesheet

const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email address').required('Email is required'),
    password: Yup.string().required('Password is required'),
});

const LoginScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [login, { isLoading }] = useLoginMutation();

    const { userInfo } = useSelector((state) => state.auth);

    const { search } = useLocation();
    const sp = new URLSearchParams(search);
    const redirect = sp.get('redirect') || '/';

    useEffect(() => {
        if (userInfo) {
            if (userInfo.isAdmin) {
                navigate(redirect);
            } else {
                dispatch(logout());
            }
        }
    }, [navigate, redirect, userInfo, dispatch]);

    const submitHandler = async (values) => {
        try {
            const res = await login(values).unwrap();
            if (!res.isAdmin) {
                addToast('Access Denied. Admin accounts only.', 'error');
                return;
            }
            dispatch(setCredentials({ ...res }));
            addToast('Admin Login successful', 'success');
            navigate(redirect);
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    };

    return (
        <div className="auth-page-container">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">DL</div>
                    <h1 className="auth-title">Welcome Back, Admin</h1>
                    <p className="auth-subtitle">Sign in to manage Dream Look</p>
                </div>

                <Formik
                    initialValues={{ email: '', password: '' }}
                    validationSchema={LoginSchema}
                    onSubmit={submitHandler}
                >
                    {({ isSubmitting, isValid, dirty }) => (
                        <Form>
                            <FormField
                                label="Email Address"
                                name="email"
                                type="email"
                                placeholder="name@dreamlook.com"
                            />
                            
                            <FormField
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                            />

                            <div className="auth-forgot-password">
                                <Link to="/admin/forgot-password">
                                    Forgot Password?
                                </Link>
                            </div>

                            <Button
                                type="submit"
                                fullWidth
                                loading={isLoading || isSubmitting}
                                disabled={isLoading || isSubmitting}
                            >
                                Sign In
                            </Button>
                        </Form>
                    )}
                </Formik>

                <div className="auth-footer">
                    New Administrator? <Link to={redirect ? `/admin/register?redirect=${redirect}` : '/admin/register'}>Request Access</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;
