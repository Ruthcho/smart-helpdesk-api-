import AppError from '../utils/AppError.js';

/**
 * 404 לנתיב שלא הוגדר באפליקציה.
 * נרשם אחרי כל ה-routes, לפני errorHandler.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    error: {
      statusCode: 404,
      message: `Not found: ${req.method} ${req.originalUrl}`,
    },
  });
}

/**
 * Global error middleware — חייב להיות האחרון בשרשרת.
 * Express 5 תופס שגיאות async אוטומטית ומעביר אותן לכאן.
 *
 * - שגיאה עם statusCode מוגדר (AppError) → מוחזר אותו סטטוס
 * - שגיאה לא צפויה → 500, בלי לחשוף פרטים פנימיים
 * - בפורמט JSON אחיד: { error: { statusCode, message, details? } }
 *
 * @param {Error & { statusCode?: number, details?: unknown }} err
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const hasStatus = err instanceof AppError || Number.isInteger(err.statusCode);
  const statusCode = hasStatus ? err.statusCode : 500;
  const message = hasStatus ? err.message : 'Internal server error';

  if (!hasStatus) {
    console.error('[unhandled error]', err);
  }

  res.status(statusCode).json({
    error: {
      statusCode,
      message,
      ...(err.details ? { details: err.details } : {}),
    },
  });
}
