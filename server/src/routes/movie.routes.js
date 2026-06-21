import { Router } from 'express';

const router = Router();

const movies = [
  { id: 1, title: 'Moonlit Echoes', language: 'English', genre: 'Drama', year: 2024, rating: 4.8 },
  { id: 2, title: 'Manjil Vazhikal', language: 'Malayalam', genre: 'Thriller', year: 2023, rating: 4.6 }
];

router.get('/', (_req, res) => res.json({ data: movies }));
router.get('/:id', (req, res) => {
  const movie = movies.find((item) => item.id === Number(req.params.id));
  if (!movie) return res.status(404).json({ message: 'Movie not found' });
  res.json({ data: movie });
});
router.post('/', (_req, res) => res.status(201).json({ message: 'Movie created' }));

export default router;
