import React from 'react';
import './Input.css';

const Input = ({
    label,
    id,
    error,
    type = 'text',
    className = '',
    multiline = false,
    rows = 3,
    ...props
}) => {
    const inputId = id || props.name || Math.random().toString(36).substr(2, 9);

    const inputClass = 'ui-input';

    return (
        <div className={`ui-input-group ${error ? 'ui-input-error' : ''} ${className}`}>
            {label && (
                <label htmlFor={inputId} className="ui-label">
                    {label}
                </label>
            )}

            {multiline ? (
                <textarea
                    id={inputId}
                    className={inputClass}
                    rows={rows}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    {...props}
                />
            ) : (
                <input
                    id={inputId}
                    type={type}
                    className={inputClass}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    {...props}
                />
            )}

            {error && (
                <span id={`${inputId}-error`} className="ui-error-message" role="alert">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
