import * as ticketsService from '../services/tickets.service.js';

/** ללא try/catch — שגיאות זורמות ל-errorHandler (Express 5). */

export async function getAll(req, res) {
  res.json(ticketsService.getAll());
}

export async function getById(req, res) {
  res.json(ticketsService.getById(req.params.id));
}

export async function create(req, res) {
  res.status(201).json(ticketsService.create(req.body));
}

export async function update(req, res) {
  res.json(ticketsService.update(req.params.id, req.body));
}

export async function remove(req, res) {
  ticketsService.remove(req.params.id);
  res.status(204).end();
}
