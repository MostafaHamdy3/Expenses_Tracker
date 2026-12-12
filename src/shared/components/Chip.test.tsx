import { fireEvent, render, screen } from '@testing-library/react-native';

import { Chip } from './Chip';

describe('Chip', () => {
  it('calls onPress and reports its selected state', async () => {
    const onPress = jest.fn();
    await render(<Chip label="Today" selected onPress={onPress} />);

    const chip = screen.getByRole('button', { name: 'Today' });
    await fireEvent.press(chip);

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(chip).toBeSelected();
  });

  it('is not selected when selected is false', async () => {
    await render(<Chip label="Yesterday" selected={false} onPress={jest.fn()} />);

    expect(screen.getByRole('button', { name: 'Yesterday' })).not.toBeSelected();
  });
});
