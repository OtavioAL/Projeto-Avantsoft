import { COLORS } from '@/const';

export function getRandomColor(): string {
  const colorValues = Object.values(COLORS);
  const randomIndex = Math.floor(Math.random() * colorValues.length);
  return colorValues[randomIndex] as string;
}
