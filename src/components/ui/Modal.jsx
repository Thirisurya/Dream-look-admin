import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FaTimes } from 'react-icons/fa';
import './Modal.css';

const Modal = ({ isOpen, onClose, title, children, footer }) => {
    const modalRef = useRef(null);

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleEscape);
            // Focus trap could be added here
        }

        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return createPortal(
        <div className="ui-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div
                className="ui-modal"
                onClick={(e) => e.stopPropagation()}
                ref={modalRef}
            >
                <div className="ui-modal-header">
                    <h2 id="modal-title" className="ui-modal-title">{title}</h2>
                    <button className="ui-modal-close" onClick={onClose} aria-label="Close modal">
                        <FaTimes />
                    </button>
                </div>

                <div className="ui-modal-body">
                    {children}
                </div>

                {footer && (
                    <div className="ui-modal-footer">
                        {footer}
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
};

export default Modal;
