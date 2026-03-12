import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastProvider } from '../components/ui/Toast';
import store from '../store'; // Use the real store for now, or mock store

const AllTheProviders = ({ children }) => {
    return (
        <HelmetProvider>
            <Provider store={store}>
                <ToastProvider>
                    <BrowserRouter>
                        {children}
                    </BrowserRouter>
                </ToastProvider>
            </Provider>
        </HelmetProvider>
    );
};

const customRender = (ui, options) =>
    render(ui, { wrapper: AllTheProviders, ...options });

// re-export everything
export * from '@testing-library/react';

// override render method
export { customRender as render };
