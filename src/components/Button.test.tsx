import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from './Button';

describe('Button', () => {
  it('renders the button with the correct label', () => {
    render(<Button label="Generate UUID" onClick={() => {}} />);

    expect(
      screen.getByRole('button', { name: 'Generate UUID' }),
    ).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button label="Generate UUID" onClick={handleClick} />);

    await user.click(screen.getByRole('button', { name: 'Generate UUID' }));

    expect(handleClick).toHaveBeenCalledOnce();
  });
});
