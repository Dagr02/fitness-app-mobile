import { ProgramData } from '@/components/providers/ProgramProvider';
import { isProgramValid } from '@/utils/validation';
import { findEmptyDays } from '@/utils/validation';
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

describe('findEmptyDays', () => {
  const squat = { exerciseId: 10, exerciseName: 'Squat', sets: 3, reps: 5, orderIndex: 0 };

  it('finds a day that was skipped', () => {
    const days: ProgramData['days'] = [];
    days[1] = { dayNumber: 2, exercises: [squat] };

    expect(findEmptyDays(days, 2)).toEqual([1]);
  });

  it('finds nothing when every day has an exercise', () => {
    expect(findEmptyDays([{ dayNumber: 1, exercises: [squat] }], 1)).toEqual([]);
  });
});