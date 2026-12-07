import * as categoriesRepository from '../repositories/categories.repository.js';
import * as ticketsRepository from '../repositories/tickets.repository.js';
import AppError from '../utils/AppError.js';

/**
 * לוגיקה עסקית לקטגוריות.
 * ללא req/res — מקבל ומחזיר נתונים, זורק AppError.
 */

/** מחזיר קטגוריה או זורק 404. */
function getOrThrow(id) {
  const category = categoriesRepository.findById(id);
  if (!category) throw new AppError(404, `Category ${id} not found`);
  return category;
}

/** שם כפול (ללא רישיות) הוא שגיאה; ה-id המדובר מוחרג בעדכון. */
function assertNameAvailable(name, excludeId = null) {
  const existing = categoriesRepository.findByName(name);
  if (existing && existing.id !== excludeId) {
    throw new AppError(409, 'A category with this name already exists');
  }
}

export function getAll() {
  return categoriesRepository.findAll();
}

export function getById(id) {
  return getOrThrow(id);
}

export function create({ name, description }) {
  assertNameAvailable(name);
  return categoriesRepository.create({ name, description });
}

export function update(id, changes) {
  getOrThrow(id);
  if (changes.name !== undefined) assertNameAvailable(changes.name, id);
  return categoriesRepository.update(id, changes);
}

export function remove(id) {
  getOrThrow(id);
  // מותר למחוק גם כשקיימות פניות resolved; הן נשארות עם ה-categoryId הישן.
  if (ticketsRepository.existsActiveByCategoryId(id)) {
    throw new AppError(409, 'Cannot delete a category that has active tickets');
  }
  categoriesRepository.deleteById(id);
}
