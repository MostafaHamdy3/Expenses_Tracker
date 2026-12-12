import { cn } from './cn';

describe('cn', () => {
  it('lets a later class override a conflicting earlier one', () => {
    expect(cn('p-2 text-white', 'p-4')).toBe('text-white p-4');
  });

  it('ignores falsy values', () => {
    expect(cn('p-2', undefined, false, null, '')).toBe('p-2');
  });
});
