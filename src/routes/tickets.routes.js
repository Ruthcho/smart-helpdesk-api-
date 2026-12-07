import { Router } from 'express';
import * as controller from '../controllers/tickets.controller.js';
import validate from '../middlewares/validate.js';
import {
  createTicketSchema,
  updateTicketSchema,
  ticketIdParamsSchema,
} from '../schemas/tickets.schema.js';

const router = Router();

router.get('/', controller.getAll);
router.get('/:id', validate({ params: ticketIdParamsSchema }), controller.getById);
router.post('/', validate({ body: createTicketSchema }), controller.create);
router.put(
  '/:id',
  validate({ params: ticketIdParamsSchema, body: updateTicketSchema }),
  controller.update,
);
router.delete('/:id', validate({ params: ticketIdParamsSchema }), controller.remove);

export default router;
