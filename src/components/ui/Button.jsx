import React from 'react';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    loading = false,
    disabled,
    ...props
}) => {
    const baseClass = 'ui-button';
    const variantClass = `ui-button-${variant}`;
    const sizeClass = `ui-button-${size}`;
    const widthClass = fullWidth ? 'ui-button-full' : '';

    return (
        <button
            className={`${baseClass} ${variantClass} ${sizeClass} ${widthClass} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <span className="spinner" aria-hidden="true" />}
            {children}
        </button>
    );
};

export default Button;
