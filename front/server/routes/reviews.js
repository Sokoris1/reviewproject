import { Router } from 'express';
import { createReview, deleteReview, findReviewById, listReviews, updateReview } from '../db.js';
import { requireAuth } from '../middleware/require-auth.js';
import { reviewSchema } from '../schemas.js';

const router = Router();

const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const canManage = (user, review) => user.role === 'admin' || user.id === review.author.id;

router.get('/', (req, res) => {
  res.json(listReviews());
});

router.post('/', requireAuth, (req, res) => {
  const parsed = reviewSchema.safeParse(req.body);

  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: parsed.error.issues[0]?.message || 'Некорректные данные' });
  }

  const review = createReview({ userId: req.user.id, ...parsed.data });
  res.status(201).json(review);
});

router.put('/:id', requireAuth, (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    return res.status(400).json({ error: 'Некорректный id рецензии' });
  }

  const review = findReviewById(id);

  if (!review) {
    return res.status(404).json({ error: 'Рецензия не найдена' });
  }

  if (!canManage(req.user, review)) {
    return res.status(403).json({ error: 'Нет прав на редактирование этой рецензии' });
  }

  const parsed = reviewSchema.safeParse(req.body);

  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: parsed.error.issues[0]?.message || 'Некорректные данные' });
  }

  res.json(updateReview(id, parsed.data));
});

router.delete('/:id', requireAuth, (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    return res.status(400).json({ error: 'Некорректный id рецензии' });
  }

  const review = findReviewById(id);

  if (!review) {
    return res.status(404).json({ error: 'Рецензия не найдена' });
  }

  if (!canManage(req.user, review)) {
    return res.status(403).json({ error: 'Нет прав на удаление этой рецензии' });
  }

  deleteReview(id);
  res.status(204).end();
});

export default router;
