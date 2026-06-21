import { Router } from 'express';

const router = Router();

const reviews = [];

router.get('/', (_req, res) => res.json({ data: reviews }));
router.post('/', (req, res) => {
  const review = { id: reviews.length + 1, ...req.body };
  reviews.unshift(review);
  res.status(201).json({ message: 'Review added', data: review });
});
router.put('/:id', (_req, res) => res.json({ message: 'Review updated' }));
router.delete('/:id', (_req, res) => res.json({ message: 'Review deleted' }));

export default router;
