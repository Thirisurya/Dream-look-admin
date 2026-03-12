import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './AuthScreen.css'; // Use unified auth styling

const ForgotPasswordScreen = () => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { addToast } = useToast();

    const submitHandler = (e) => {
        e.preventDefault();

        // Mock API call
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
                addToast('Please enter a valid email address', 'error');
                return;
            }
            addToast(`Password reset link sent to ${email}`, 'success');
            setEmail('');
        }, 1500);
    };

    return (
        <div className="auth-page-container">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">DL</div>
                    <h1 className="auth-title">Forgot Password</h1>
                    <p className="auth-subtitle">
                        Enter your email address and we'll send you a link to reset your password.
                    </p>
                </div>
                
                <form onSubmit={submitHandler}>
                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="name@dreamlook.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        fullWidth
                        loading={isLoading}
                        disabled={isLoading}
                    >
                        Send Reset Link
                    </Button>
                </form>

                <div className="auth-footer">
                    Remember your password? <Link to="/admin/login">Sign In</Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordScreen;
