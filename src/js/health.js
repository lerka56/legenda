/**
 * Определяет статус здоровья персонажа
 * @param {Object} character - Объект персонажа
 * @param {string} character.name - Имя персонажа
 * @param {number} character.health - Уровень здоровья
 * @returns {string} Статус здоровья: 'healthy', 'wounded', 'critical'
 */
export function getHealthStatus(character) {
  const { health } = character;
    
  if (health > 50) {
    return 'healthy';
  }
  if (health >= 15) {
    return 'wounded';
  }
  return 'critical';
}