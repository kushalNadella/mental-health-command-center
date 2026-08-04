import { Router } from 'express';
import { login, logout, me } from './auth.controller.js';
import { requireAuth } from './auth.middleware.js';

const router = Router();

// Public auth endpoints
router.post('/login', login);

// Protected auth endpoints
router.post('/logout', requireAuth, logout);
router.get('/me', requireAuth, me);

export default router;
