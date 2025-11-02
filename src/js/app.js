import { getHealthStatus } from './health.js';

// Демонстрация работы функции
const characters = [
  { name: 'Маг', health: 90 },
  { name: 'Лучник', health: 40 },
  { name: 'Воин', health: 10 },
];

characters.forEach(character => {
  const status = getHealthStatus(character);
  console.log(`${character.name}: ${character.health} HP - ${status}`);
});