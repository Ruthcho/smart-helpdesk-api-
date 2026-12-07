import { z } from 'zod';

export const TICKET_PRIORITIES = ['low', 'medium', 'high'];
export const TICKET_STATUSES = ['open', 'in_progress', 'resolved'];

const titleField = z
  .string({ message: 'title is required' })
  .trim()
  .min(3, 'title must be at least 3 characters');

const descriptionField = z
  .string({ message: 'description is required' })
  .trim()
  .min(10, 'description must be at least 10 characters');

// categoryId — מזהה של קטגוריה קיימת (מספר שלם חיובי).
const categoryIdField = z.coerce
  .number({ message: 'categoryId must be a number' })
  .int('categoryId must be an integer')
  .positive('categoryId must be positive');

const priorityField = z.enum(TICKET_PRIORITIES, {
  message: `priority must be one of: ${TICKET_PRIORITIES.join(', ')}`,
});

const statusField = z.enum(TICKET_STATUSES, {
  message: `status must be one of: ${TICKET_STATUSES.join(', ')}`,
});

/**
 * יצירת פנייה (POST).
 * status אינו מתקבל מהלקוח — נקבע בשרת ל-open.
 */
export const createTicketSchema = z
  .object({
    title: titleField,
    description: descriptionField,
    categoryId: categoryIdField,
    priority: priorityField.default('medium'),
  })
  .strict('unknown fields are not allowed');

/** עדכון פנייה (PUT): כל השדות אופציונליים, לפחות שדה אחד. */
export const updateTicketSchema = z
  .object({
    title: titleField.optional(),
    description: descriptionField.optional(),
    categoryId: categoryIdField.optional(),
    priority: priorityField.optional(),
    status: statusField.optional(),
  })
  .strict('unknown fields are not allowed')
  .refine((data) => Object.keys(data).length > 0, {
    message: 'at least one field is required',
  });

/** פרמטר נתיב :id — מספר שלם חיובי. */
export const ticketIdParamsSchema = z.object({
  id: z.coerce
    .number({ message: 'id must be a number' })
    .int('id must be an integer')
    .positive('id must be positive'),
});
