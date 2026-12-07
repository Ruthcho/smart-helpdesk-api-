import AppError from '../utils/AppError.js';

/**
 * Middleware גנרי: מאמת את חלקי הבקשה לפי סכמות Zod.
 * קלט לא תקין → 400 עם details, מועבר ל-errorHandler בלי להגיע ל-controller.
 *
 * @param {{ params?: import('zod').ZodType, query?: import('zod').ZodType, body?: import('zod').ZodType }} schemas
 * @returns {import('express').RequestHandler}
 */
export function validate(schemas) {
  return (req, res, next) => {
    for (const part of ['params', 'query', 'body']) {
      const schema = schemas[part];
      if (!schema) continue;

      const result = schema.safeParse(req[part]);
      if (!result.success) {
        const details = result.error.issues.map((issue) => ({
          location: part,
          path: issue.path.join('.'),
          message: issue.message,
        }));
        const error = new AppError(400, 'Validation failed');
        error.details = details;
        return next(error);
      }

      req[part] = result.data;
    }
    return next();
  };
}

export default validate;
