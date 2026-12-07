/**
 * מאגר קטגוריות בזיכרון.
 * גישה לנתונים בלבד — ללא ולידציה וללא כללי עסק.
 */

const categories = [];
let nextId = 1;

export function findAll() {
  return [...categories];
}

export function findById(id) {
  return categories.find((category) => category.id === id) ?? null;
}

/** חיפוש לפי שם, ללא תלות ברישיות ובהרווחים בקצוות. */
export function findByName(name) {
  const needle = name.trim().toLowerCase();
  return categories.find((category) => category.name.toLowerCase() === needle) ?? null;
}

export function create({ name, description = '' }) {
  const now = new Date().toISOString();
  const category = {
    id: nextId++,
    name,
    description,
    createdAt: now,
    updatedAt: now,
  };
  categories.push(category);
  return category;
}

export function update(id, changes) {
  const category = findById(id);
  if (!category) return null;

  if (changes.name !== undefined) category.name = changes.name;
  if (changes.description !== undefined) category.description = changes.description ?? '';
  category.updatedAt = new Date().toISOString();
  return category;
}

export function deleteById(id) {
  const index = categories.findIndex((category) => category.id === id);
  if (index === -1) return false;
  categories.splice(index, 1);
  // ה-id ששוחרר לא יוחזר לשימוש: פניות resolved נשארות עם categoryId ישן.
  if (id >= nextId) nextId = id + 1;
  return true;
}
