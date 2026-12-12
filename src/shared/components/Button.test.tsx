import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from './Button';

describe('Button', () => {
  it('shows its label and calls onPress', async () => {
    const onPress = jest.fn();
    await render(<Button btnText="Save" onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Save' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', async () => {
    const onPress = jest.fn();
    await render(<Button btnText="Save" onPress={onPress} disabled />);

    const button = screen.getByRole('button', { name: 'Save' });
    await fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
  });

  it('shows a spinner instead of the label while loading', async () => {
    await render(<Button btnText="Save" onPress={jest.fn()} isLoading />);

    expect(screen.queryByText('Save')).toBeNull();
    expect(screen.getByRole('button', { name: 'Save' })).toBeBusy();
  });
});
