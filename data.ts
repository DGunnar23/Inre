export type Goal = {
  id: string;
  title: string;
  label: string;
  progress: number;
  detail: string;
};

export const dailyHabits = [
  { day: 'M', done: true },
  { day: 'T', done: true },
  { day: 'O', done: true },
  { day: 'T', done: true },
  { day: 'F', done: true },
  { day: 'L', done: false },
  { day: 'S', done: false }
];

export const goals: Goal[] = [
  {
    id: 'focus',
    label: 'Fokusmål',
    title: 'Träna fokus varje dag',
    progress: 71,
    detail: '7 dagar i rad'
  },
  {
    id: 'long',
    label: 'Långsiktigt mål',
    title: 'Springa Stockholm Marathon',
    progress: 63,
    detail: '42,2 km'
  }
];

export const sessions = [
  { title: 'Fokus & Närvaro', minutes: 20, tag: 'Rekommenderad' },
  { title: 'Målbild', minutes: 12, tag: 'Visualisering' },
  { title: 'Andning', minutes: 5, tag: 'Snabb reset' }
];
