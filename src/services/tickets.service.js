import * as ticketsRepository from '../repositories/tickets.repository.js';
import * as categoriesRepository from '../repositories/categories.repository.js';
import AppError from '../utils/AppError.js';

/**
 * לוגיקה עסקית לפניות.
 * ללא req/res — מקבל ומחזיר נתונים, זורק AppError.
 */

/** מחזיר פנייה או זורק 404. */
function getOrThrow(id) {
  const ticket = ticketsRepository.findById(id);
  if (!ticket) throw new AppError(404, `Ticket ${id} not found`);
  return ticket;
}

/**
 * categoryId נשמר כמחרוזת; categories.repository עובד עם מזהים מספריים,
 * לכן ההשוואה נעשית אחרי המרה ל-Number. ערך לא מספרי → לא נמצאה קטגוריה.
 */
function assertCategoryExists(categoryId) {
  if (!categoriesRepository.findById(Number(categoryId))) {
    throw new AppError(404, `Category ${categoryId} not found`);
  }
}

export function getAll() {
  return ticketsRepository.findAll();
}

export function getById(id) {
  return getOrThrow(id);
}

export function create({ title, description, categoryId, priority }) {
  assertCategoryExists(categoryId);
  return ticketsRepository.create({ title, description, categoryId, priority });
}

export function update(id, changes) {
  getOrThrow(id);
  if (changes.categoryId !== undefined) assertCategoryExists(changes.categoryId);
  return ticketsRepository.update(id, changes);
}

export function remove(id) {
  getOrThrow(id);
  ticketsRepository.deleteById(id);
}
