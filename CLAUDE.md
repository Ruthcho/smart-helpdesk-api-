# smart-helpdesk-api — קובץ הנחיות

## סביבת ריצה

- **Node.js 18+** (ES2022).
- **ES Modules בלבד** — `import` / `export`. אסור `require`, אסור `module.exports`.
  ב-`package.json` חייב להיות `"type": "module"`.

## שכבות ואחריות

```
route → middleware(validate) → controller → service → repository
```

| שכבה | אחריות |
|---|---|
| `src/routes/` | הגדרת נתיבים, חיבור `validate` וה-controller. ללא לוגיקה. |
| `src/middlewares/validate.js` | ולידציה ב-Zod של `params`/`query`/`body`. קלט לא תקין → 400 דרך `errorHandler`. |
| `src/controllers/` | דק מאוד: קריאה ל-service והחזרת התשובה. **ללא `try/catch`** — שגיאות זורמות ל-`errorHandler` (Express 5 תופס גם `async`). |
| `src/services/` | כל הלוגיקה העסקית. **אסור מוחלט להשתמש ב-`req` ו-`res`** — מקבל ומחזיר נתונים בלבד, זורק `AppError`. |
| `src/repositories/` | גישה לנתונים בלבד. ללא ולידציה וללא כללי עסק. |
| `src/schemas/` | סכמות Zod — סכמה נפרדת ל-POST ול-PUT לכל ישות. |
| `src/docs/openapi.json` | מפרט OpenAPI — **חייב להתעדכן בכל שינוי ב-routes או ב-schemas**. |
| `src/app.js` | הרכבת אפליקציית Express (middlewares, routes, `/api-docs`, `errorHandler` אחרון). |
| `src/server.js` | `app.listen(PORT)` בלבד; `PORT` מתוך `.env`. |

`.env` מקומי + `.env.example` בגיט.

## פורמט תשובת שגיאה אחיד

כל שגיאה מוחזרת כ-JSON אחד:

```json
{ "error": { "message": "תיאור השגיאה", "details": [] } }
```

- `details` אופציונלי — מפרט שדות לא תקינים (ולידציית Zod).
- `errorHandler.js` מטפל ב-`AppError`, בשגיאות Zod, ובניתוב לא קיים (404 כללי).

## ולידציה — Zod

**מבנה (בשער השרת, `validate.js`):**

- `categories` (POST/PUT):
  - `name`: חובה, 2–50 תווים.
  - `description`: אופציונלי, עד 200 תווים.
- `tickets` (POST):
  - `title`: חובה, לפחות 3 תווים.
  - `description`: חובה, לפחות 10 תווים.
  - `categoryId`: מחרוזת לא ריקה.
  - `priority`: `low` | `medium` | `high`, ברירת מחדל `medium`.
  - `status`: נקבע בשרת ל-`open` — **אין לקבל אותו מהלקוח**.
- `tickets` (PUT):
  - הכל אופציונלי, כולל `status`: `open` | `in_progress` | `resolved`.
  - חייב להישלח **לפחות שדה אחד** שמתקבל לעדכון (אחרת 400).

**עסקית (ב-services):**

- `tickets.service` — ב-POST וב-עדכון `categoryId` חובה לוודא שהקטגוריה קיימת ב-`categories.repository`; אחרת `AppError` (400/404).
- `categories.service` — מחיקת קטגוריה שיש לה פניות שאינן `resolved` (`open`/`in_progress`) → `AppError` 409 Conflict. פניות `resolved` אינן חוסמות מחיקה ונשארות עם ה-`categoryId` הישן.

## API docs

- Swagger UI פעיל ב-`/api-docs`, והמפרט הגולמי ב-`/api-docs.json`.
- `src/docs/openapi.json` **מסונכרן ידנית** בכל שינוי ב-routes או ב-schemas, כולל:
  - שדות ו-enum של כל סכמה.
  - תשובות `400` ו-`404` לכל נתיב רלוונטי.
- אין לשכוח עדכון המפרט כ**חלק מאותו שינוי** — לא בשלב נפרד.
