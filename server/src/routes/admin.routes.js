import { Router } from 'express';

const router = Router();

router.get('/dashboard', (_req, res) => {
  res.json({
    metrics: {
      totalUsers: 1240,
      totalMovies: 380,
      totalBooks: 210,
      totalReviews: 7420,
      totalReports: 16
    }
  });
});

router.get('/users', (_req, res) => res.json({ data: [] }));

export default router;
