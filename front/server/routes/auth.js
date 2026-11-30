import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { COOKIE_NAME, COOKIE_OPTIONS, hashPassword, signToken, verifyPassword } from '../auth.js';
import { createUser, findUserByMail, findUserByNickname, publicUser } from '../db.js';
import { requireAuth } from '../middleware/require-auth.js';
import { loginSchema, registerSchema } from '../schemas.js';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Слишком много попыток. Попробуйте позже.' },
});

const setSession = (res, user) => {
  res.cookie(COOKIE_NAME, signToken(user), COOKIE_OPTIONS);
};

const clearSession = (res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: COOKIE_OPTIONS.httpOnly,
    sameSite: COOKIE_OPTIONS.sameSite,
    secure: COOKIE_OPTIONS.secure,
    path: COOKIE_OPTIONS.path,
  });
};

router.post('/register', authLimiter, async (req, res, next) => {
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: parsed.error.issues[0]?.message || 'Некорректные данные' });
  }

  const { nickname, mail, password } = parsed.data;

  try {
    if (findUserByMail(mail) || findUserByNickname(nickname)) {
      return res
        .status(409)
        .json({ error: 'Пользователь с таким email или nickname уже существует' });
    }

    const user = createUser({
      nickname,
      mail,
      passwordHash: await hashPassword(password),
    });

    setSession(res, user);
    res.status(201).json({ message: 'Пользователь зарегистрирован', user: publicUser(user) });
  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res
        .status(409)
        .json({ error: 'Пользователь с таким email или nickname уже существует' });
    }

    next(err);
  }
});

router.post('/login', authLimiter, async (req, res, next) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: parsed.error.issues[0]?.message || 'Некорректные данные' });
  }

  const { mail, password } = parsed.data;

  try {
    const user = findUserByMail(mail);
    const passwordMatches = user ? await verifyPassword(password, user.password_hash) : false;

    if (!user || !passwordMatches) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    setSession(res, user);
    res.status(200).json({ message: 'Авторизация успешна', user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (req, res) => {
  clearSession(res);
  res.json({ message: 'Вы вышли из аккаунта' });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

export default router;
