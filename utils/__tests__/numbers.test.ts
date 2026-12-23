import { toWholeNumber } from '@/utils/numbers';

import { toDecimalNumber } from '@/utils/numbers';

describe('toWholeNumber', () => {
  it('reads a normal number', () => {
    expect(toWholeNumber('12')).toBe(12);
  });

  it.each(['3,', '3.', '-3', 'NaN3'])('keeps only the digits in "%s"', (text) => {
    expect(toWholeNumber(text)).toBe(3);
  });

  it('gives 0 when there are no digits', () => {
    expect(toWholeNumber(',')).toBe(0);
  });
});

describe('toDecimalNumber', () => {
  it.each(['2.5', '2,5'])('reads "%s" as 2.5', (text) => {
    expect(toDecimalNumber(text)).toBe(2.5);
  });

  it.each(['', '.', '2.5.5'])('gives 0 for "%s"', (text) => {
    expect(toDecimalNumber(text)).toBe(0);
  });
});