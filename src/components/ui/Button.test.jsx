/* eslint-disable no-undef */
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import Button from './Button';

describe('Button Component', () => {
    it('renders with correct text', () => {
        render(<Button>Click Me</Button>);
        expect(screen.getByText('Click Me')).toBeInTheDocument();
    });

    it('handles click events', () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick}>Click Me</Button>);

        fireEvent.click(screen.getByText('Click Me'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('shows loading state and is disabled', () => {
        render(<Button loading>Submit</Button>);
        // Check if spinner is present
        // Depending on implementation, you might query by class or assume role
        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
        // Our component renders a span with class "spinner"
        // We can check for that differently, or just check disabled state is enough for this basic test.
        // Let's use a simple querySelector on container if RTL queries are tricky for unlabelled spans
        expect(button.querySelector('.spinner')).toBeInTheDocument();
    });

    it('applies variant classes', () => {
        render(<Button variant="danger">Delete</Button>);
        const button = screen.getByRole('button');
        // This depends on how your Button component applies classes. 
        expect(button.className).toContain('ui-button-danger');
    });
});
