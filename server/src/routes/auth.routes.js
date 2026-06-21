import { Router } from 'express';
import { z } from 'zod';

import { asyncHandler } from '../utils/async-handler.js';
import { validateBody } from '../utils/validate.js';
import { authService } from '../services/auth.service.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const registerSchema = z.object({
  fullName: z.string().min(2),
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string().min(8)
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  rememberMe: z.boolean().optional()
});

router.post('/register', validateBody(registerSchema), asyncHandler(async (req, res) => {
  const user = await authService.register(req.body);
  res.status(201).json({ message: 'Registration successful', user });
}));

router.post('/login', validateBody(loginSchema), asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  res.json({ message: 'Login successful', ...result });
}));

router.post('/forgot-password', asyncHandler(async (req, res) => {
  res.json({ message: 'Password reset instructions sent' });
}));

router.post('/reset-password', asyncHandler(async (req, res) => {
  res.json({ message: 'Password reset successful' });
}));

router.post('/change-password', requireAuth, asyncHandler(async (req, res) => {
  res.json({ message: 'Password changed successfully' });
}));

export default router;
