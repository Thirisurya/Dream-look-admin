import React from 'react';
import { Link } from 'react-router-dom';
import './CheckoutSteps.css';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
    return (
        <nav className="checkout-steps">
            <div className={`step-item ${step1 ? 'active' : ''}`}>
                {step1 ? <Link to="/login">Sign In</Link> : <span>Sign In</span>}
            </div>
            <div className="step-divider"></div>
            <div className={`step-item ${step2 ? 'active' : ''}`}>
                {step2 ? <Link to="/shipping">Shipping</Link> : <span>Shipping</span>}
            </div>
            <div className="step-divider"></div>
            <div className={`step-item ${step3 ? 'active' : ''}`}>
                {step3 ? <Link to="/payment">Payment</Link> : <span>Payment</span>}
            </div>
            <div className="step-divider"></div>
            <div className={`step-item ${step4 ? 'active' : ''}`}>
                {step4 ? <Link to="/placeorder">Place Order</Link> : <span>Place Order</span>}
            </div>
        </nav>
    );
};

export default CheckoutSteps;
