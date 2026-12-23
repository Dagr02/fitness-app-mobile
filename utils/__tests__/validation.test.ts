import { ProgramData } from '@/components/providers/ProgramProvider';
import { isProgramValid } from '@/utils/validation';

const validData: ProgramData = {
  program: {
    id: 1,
    name: 'Strength plan',
    description: 'Three days a week',
    startDate: '2026-01-05T00:00:00',
    endDate: '2026-03-30T00:00:00',
  },
  days: [],
  currentDay: 1,
  numDays: 0,
};

describe('isProgramValid', () => {
  it('accepts a complete programme', () => {
    expect(isProgramValid(validData)).toBe(true);
  });

  it('refuses a name made of spaces', () => {
    const data = { ...validData, program: { ...validData.program, name: '   ' } };

    expect(isProgramValid(data)).toBe(false);
  });

  it('accepts a programme without a description', () => {
    const data = { ...validData, program: { ...validData.program, description: '' } };

    expect(isProgramValid(data)).toBe(true);
  });
});