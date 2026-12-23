import { ProgramData } from '@/components/providers/ProgramProvider';
import {
  convertProgramDataToCreateProgramDTO,
  convertProgramDataToUpdateProgramDTO,
} from '@/utils/apiConverter';

const data: ProgramData = {
  program: {
    id: 7,
    name: 'Strength plan',
    description: 'Three days a week',
    startDate: '2026-01-05T00:00:00',
    endDate: '2026-03-30T00:00:00',
  },
  days: [
    {
      dayNumber: 2,
      exercises: [
        { exerciseId: 10, programExerciseId: 55, exerciseName: 'Squat', sets: 3, reps: 5, orderIndex: 0, weightUsed: 100 },
      ],
    },
  ],
  currentDay: 1,
  numDays: 1,
};

it('converts a programme for creating', () => {
  expect(convertProgramDataToCreateProgramDTO(data)).toEqual({
    name: 'Strength plan',
    description: 'Three days a week',
    startDate: '2026-01-05T00:00:00',
    endDate: '2026-03-30T00:00:00',
    workouts: [{ day: 2, exercises: [{ exerciseId: 10, sets: 3, reps: 5, weight: 100 }] }],
  });
});

it('keeps the ids when updating', () => {
  const dto = convertProgramDataToUpdateProgramDTO(data);

  expect(dto.programId).toBe(7);
  expect(dto.workouts[0].exercises[0].programExerciseId).toBe(55);
});