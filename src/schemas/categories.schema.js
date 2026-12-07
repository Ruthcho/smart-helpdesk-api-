import { z } from 'zod';

const nameField = z
  .string({ message: 'name is required' })
  .trim()
  .min(2, 'name must be at least 2 characters')
  .max(50, 'name must be at most 50 characters');

const descriptionField = z
  .string()
  .trim()
  .max(200, 'description must be at most 200 characters');

/** יצירת קטגוריה (POST): name חובה, description אופציונלי. */
export const createCategorySchema = z
  .object({
    name: nameField,
    description: descriptionField.optional(),
  })
  .strict('unknown fields are not allowed');

/** עדכון קטגוריה (PUT): שדות אופציונליים, לפחות שדה אחד. */
export const updateCategorySchema = z
  .object({
    name: nameField.optional(),
    description: descriptionField.nullable().optional(),
  })
  .strict('unknown fields are not allowed')
  .refine((data) => Object.keys(data).length > 0, {
    message: 'at least one field is required',
  });

/** פרמטר נתיב :id — מספר שלם חיובי. */
export const categoryIdParamsSchema = z.object({
  id: z.coerce
    .number({ message: 'id must be a number' })
    .int('id must be an integer')
    .positive('id must be positive'),
});
