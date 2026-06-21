import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { env } from '../config/env.js';

const users = new Map();
let counter = 1;

export const authService = {
  async register({ fullName, username, email, password }) {
    const existing = [...users.values()].find((user) => user.email === email);
    if (existing) {
      throw Object.assign(new Error('Email already exists'), { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = { id: counter++, fullName, username, email, passwordHash, role: 'user' };
    users.set(user.id, user);
    return this.toPublicUser(user);
  },

  async login({ email, password }) {
    const user = [...users.values()].find((item) => item.email === email);
    if (!user) {
      throw Object.assign(new Error('Invalid credentials'), { status: 401 });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      throw Object.assign(new Error('Invalid credentials'), { status: 401 });
    }

    const token = jwt.sign({ sub: user.id, role: user.role, email: user.email }, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRES_IN
    });

    return { token, user: this.toPublicUser(user) };
  },

  toPublicUser(user) {
    return { id: user.id, fullName: user.fullName, username: user.username, email: user.email, role: user.role };
  }
};
