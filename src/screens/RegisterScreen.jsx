import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useRegisterMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './AuthScreen.css'; // Use unified auth styling

// Validation Schema
const RegisterSchema = Yup.object().shape({
    name: Yup.string()
        .min(2, 'Name must be at least 2 characters')
        .required('Name is required'),
    email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required'),
});

const RegisterScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [register, { isLoading }] = useRegisterMutation();
    const { userInfo } = useSelector((state) => state.auth);

    const { search } = useLocation();
    const sp = new URLSearchParams(search);
    const redirect = sp.get('redirect') || '/';

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [navigate, redirect, userInfo]);

    const submitHandler = async (values) => {
        try {
            const res = await register({
                name: values.name,
                email: values.email,
                password: values.password
            }).unwrap();
            dispatch(setCredentials({ ...res }));
            addToast('Registration successful', 'success');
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
                    <h1 className="auth-title">Create Account</h1>
                    <p className="auth-subtitle">Apply for administrative access</p>
                </div>
                
                <Formik
                    initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
                    validationSchema={RegisterSchema}
                    onSubmit={submitHandler}
                >
                    {({ isSubmitting, isValid, dirty }) => (
                        <Form>
                            <FormField
                                label="Full Name"
                                name="name"
                                placeholder="e.g. John Doe"
                            />
                            <FormField
                                label="Work Email"
                                name="email"
                                type="email"
                                placeholder="name@dreamlook.com"
                            />
                            <FormField
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="Create a strong password"
                            />
                            <FormField
                                label="Confirm Password"
                                name="confirmPassword"
                                type="password"
                                placeholder="Confirm your password"
                            />

                            <Button
                                type="submit"
                                fullWidth
                                loading={isLoading || isSubmitting}
                                disabled={isLoading || isSubmitting || !(isValid && dirty)}
                            >
                                Submit Request
                            </Button>
                        </Form>
                    )}
                </Formik>

                <div className="auth-footer">
                    Already have access? <Link to={redirect ? `/admin/login?redirect=${redirect}` : '/admin/login'}>Sign In</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterScreen;
