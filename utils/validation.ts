import { ProgramData } from "@/components/providers/ProgramProvider";

export const isProgramValid = (data: ProgramData): boolean => {
  const { program } = data;

  if (!program.name?.trim()) return false;
  if (!program.startDate || !program.endDate) return false;


  return true;
};

export const findEmptyDays = (days: ProgramData['days'], numDays: number): number[] =>
  Array.from({ length: numDays }, (_, i) => i + 1)
    .filter((dayNumber) => !days[dayNumber - 1]?.exercises.length);