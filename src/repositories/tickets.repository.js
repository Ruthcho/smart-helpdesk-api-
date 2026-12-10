/**
 * מאגר פניות בזיכרון.
 * גישה לנתונים בלבד — ללא ולידציה וללא כללי עסק.
 */

const tickets = [];
let nextId = 1;

export function findAll() {
  return [...tickets];
}

export function findById(id) {
  return tickets.find((ticket) => ticket.id === id) ?? null;
}

export function create({ title, description, categoryId, priority }) {
  const now = new Date().toISOString();
  const ticket = {
    id: nextId++,
    title,
    description,
    categoryId,
    priority,
    status: 'open',
    createdAt: now,
    updatedAt: now,
  };
  tickets.push(ticket);
  return ticket;
}

export function update(id, changes) {
  const ticket = findById(id);
  if (!ticket) return null;

  for (const field of ['title', 'description', 'categoryId', 'priority', 'status']) {
    if (changes[field] !== undefined) ticket[field] = changes[field];
  }
  ticket.updatedAt = new Date().toISOString();
  return ticket;
}

export function deleteById(id) {
  const index = tickets.findIndex((ticket) => ticket.id === id);
  if (index === -1) return false;
  tickets.splice(index, 1);
  return true;
}

/**
 * האם קיימת לפחות פנייה אחת המשויכת לקטגוריה שאינה resolved
 * (כלומר open או in_progress).
 */
export function existsActiveByCategoryId(categoryId) {
  const target = String(Number(categoryId));
  return tickets.some(
    (ticket) => ticket.categoryId === target && ticket.status !== 'resolved',
  );
}
