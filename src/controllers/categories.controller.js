import * as categoriesService from '../services/categories.service.js';

/** ללא try/catch — שגיאות זורמות ל-errorHandler (Express 5). */

export async function getAll(req, res) {
  res.json(categoriesService.getAll());
}

export async function getById(req, res) {
  res.json(categoriesService.getById(req.params.id));
}

export async function create(req, res) {
  res.status(201).json(categoriesService.create(req.body));
}

export async function update(req, res) {
  res.json(categoriesService.update(req.params.id, req.body));
}

export async function remove(req, res) {
  categoriesService.remove(req.params.id);
  res.status(204).end();
}
