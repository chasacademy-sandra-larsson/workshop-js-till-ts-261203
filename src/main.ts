// Startpunkten: hittar elementen, håller listan och kopplar ihop allt.
import './style.css';
import {
  addWorkout,
  createWorkout,
  filterByType,
  longestWorkout,
  removeWorkout,
  totalMinutes,
} from './workouts.ts';
import { renderSummary, renderWorkout } from './render.ts';
import type { Workout, Filter, WorkoutType } from './types.ts';

const form = document.querySelector('#workout-form') as HTMLFormElement | null;
const typeInput = document.querySelector('#type') as HTMLSelectElement | null;
const minutesInput = document.querySelector('#minutes') as HTMLInputElement | null;
const dateInput = document.querySelector('#date') as HTMLInputElement | null;
const filter = document.querySelector('#filter') as HTMLSelectElement | null;
const list = document.querySelector('#workout-list') as HTMLUListElement | null;
const summary = document.querySelector('#summary') as HTMLParagraphElement | null;

if (!form || !typeInput || !minutesInput || !dateInput || !filter || !list || !summary) {
  throw new Error('Hittar inte alla element i index.html');
}


let workouts:Workout[] = [];

const update = () => {
  const visible = filterByType(workouts, filter.value as Filter);
  list.replaceChildren(...visible.map((workout) => renderWorkout(workout, remove)));
  renderSummary(summary, totalMinutes(visible), longestWorkout(visible));
};

const remove = (id: string) => {
  workouts = removeWorkout(workouts, id);
  update();
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // Bugg 1 - Totala minuter blev en sträng - vi behöver typomvanöda
  const workout = createWorkout(typeInput.value as WorkoutType, Number(minutesInput.value), dateInput.value);
  workouts = addWorkout(workouts, workout);
  form.reset();
  update();
});

filter.addEventListener('change', update);

update();
