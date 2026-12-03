// Rena funktioner för träningspassen. Inga sidoeffekter här.
import type { Workout, WorkoutType, Filter } from "./types.ts";

export const createWorkout = (type: WorkoutType, minutes:number, date: string):Workout => ({
  id: crypto.randomUUID(),
  type,
  minutes,
  date,
});

export const addWorkout = (workouts: Workout[], workout:Workout):Workout[] => [...workouts, workout];

export const removeWorkout = (workouts:Workout[], id: string):Workout[] => workouts.filter((workout) => workout.id !== id);

export const filterByType = (workouts:Workout[], filter: Filter): Workout[] =>
  filter === 'all' ? workouts : workouts.filter((workout) => workout.type === filter);

export const totalMinutes = (workouts: Workout[]): number =>
  workouts.reduce((sum, workout) => sum + workout.minutes, 0);

export const longestWorkout = (workouts: Workout[]): Workout =>
  workouts.reduce(
    // Bugg 3 - minuts felstavat så vi får inte rätt längsta pass
    (longest, workout) => (workout.minutes > longest.minutes ? workout : longest),
    workouts[0],
  );

  const assertNever = (value: never): never => {
  throw new Error(`Ohanterat fall: ${JSON.stringify(value)}`);
};

  // Bugg  2 - Yoga var undefinied - lägg till så att den finns med som typeLabel
export const typeLabel = (type: WorkoutType) => {
  switch (type) {
    case 'run':
      return 'Löpning';
    case 'strength':
      return 'Styrka';
    case 'yoga':
      return 'Yoga';
    default:
      return assertNever(type);
  }
};

