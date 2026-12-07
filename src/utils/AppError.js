/**
 * שגיאה תפעולית עם סטטוס HTTP.
 * יורשת מ-Error ומוסיפה רק את statusCode.
 * זורקים אותה מהשכבות הפנימיות; errorHandler מתרגם אותה לתגובת JSON.
 */
export class AppError extends Error {
  /**
   * @param {number} statusCode - סטטוס HTTP (400, 404, 409...)
   * @param {string} message    - הודעה בטוחה להחזרה ללקוח
   */
  constructor(statusCode, message) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
  }
}

export default AppError;
