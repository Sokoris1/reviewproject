import { COOKIE_NAME, verifyToken } from '../auth.js';
import { findUserById, publicUser } from '../db.js';

export const requireAuth = (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  const payload = token ? verifyToken(token) : null;

  if (!payload || typeof payload !== 'object' || !payload.sub) {
    return res.status(401).json({ error: 'Требуется авторизация' });
  }

  const user = findUserById(Number(payload.sub));

  if (!user) {
    return res.status(401).json({ error: 'Сессия недействительна' });
  }

  req.user = publicUser(user);
  next();
};
