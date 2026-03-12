import React from 'react';
import Button from './ui/Button';
import './ErrorFallback.css';

const ErrorFallback = ({ error, resetErrorBoundary }) => {
    const isDev = import.meta.env.MODE === 'development';

    return (
        <div className="error-page-container">
            <div className="error-content">
                <h1 className="error-title">Oops! Something went wrong.</h1>
                <p className="error-message">
                    We encountered an unexpected error. Please try again or return using the home button.
                </p>

                {isDev && error && (
                    <div className="error-details">
                        <p className="error-code">{error.toString()}</p>
                        <pre className="error-stack">{error.stack}</pre>
                    </div>
                )}

                <div className="error-actions">
                    <Button variant="primary" onClick={resetErrorBoundary}>
                        Try Again
                    </Button>
                    <Button variant="secondary" onClick={() => window.location.href = '/'}>
                        Go Home
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ErrorFallback;
