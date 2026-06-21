import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function requireAuth(req, _res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return next(Object.assign(new Error('Unauthorized'), { status: 401 }));
  }

  try {
    const token = header.slice(7);
    req.user = jwt.verify(token, env.JWT_ACCESS_SECRET);
    next();
  } catch {
    next(Object.assign(new Error('Invalid token'), { status: 401 }));
  }
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(Object.assign(new Error('Forbidden'), { status: 403 }));
    }
    next();
  };
}
