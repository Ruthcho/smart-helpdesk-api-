import { Router } from 'express';
import * as controller from '../controllers/categories.controller.js';
import validate from '../middlewares/validate.js';
import {
  createCategorySchema,
  updateCategorySchema,
  categoryIdParamsSchema,
} from '../schemas/categories.schema.js';

const router = Router();

router.get('/', controller.getAll);
router.get('/:id', validate({ params: categoryIdParamsSchema }), controller.getById);
router.post('/', validate({ body: createCategorySchema }), controller.create);
router.put(
  '/:id',
  validate({ params: categoryIdParamsSchema, body: updateCategorySchema }),
  controller.update,
);
router.delete('/:id', validate({ params: categoryIdParamsSchema }), controller.remove);

export default router;
