import { Router } from 'express';

import authRoutes from './auth.routes.js';
import movieRoutes from './movie.routes.js';
import bookRoutes from './book.routes.js';
import reviewRoutes from './review.routes.js';
import adminRoutes from './admin.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/movies', movieRoutes);
router.use('/books', bookRoutes);
router.use('/reviews', reviewRoutes);
router.use('/admin', adminRoutes);

export default router;
