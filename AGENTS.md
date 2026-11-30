# AGENTS.md

## Структура
- Единственное приложение — `front/` (React 19 + TypeScript + Vite 7 + Tailwind CSS 4). Все команды выполняются из `front/`.
- `front/server/` — Express 5 API на том же `package.json`; Vite его не запускает и не проксирует.
- Сервер разбит на `db.js`, `auth.js`, `schemas.js`, `middleware/`, `routes/`. Не возвращать всё в один `index.js`.
- Требуется Node.js 20.19+ (ограничение Vite 7).

## Команды
- Первичная установка: `cd front && npm install`.
- API для разработки: `npm run server` (порт 5000, `node --watch`).
- UI: `npm run dev` во втором терминале.
- Проверка изменений: `npm run lint && npm run typecheck && npm run build`. Тестов нет.
- Форматирование: `npm run format`; проверка — `npm run format:check`.
- Локальный production-режим: `npm run build && npm run start` — Express раздаёт `dist` и SPA-fallback на порту 5000.

## База и авторизация
- SQLite через `better-sqlite3`, файл по умолчанию `server/data/harmonix.db` (в `.gitignore`). Схема и сиды — в `server/db.js`.
- Пароли хешируются bcryptjs; сессия — JWT в httpOnly-cookie `harmonix_token`. Токен подписывается `JWT_SECRET`.
- Для пользователей всегда использовать `publicUser`; `password_hash` не должен попадать в ответы.
- Демо-пользователи: `14@dsd.co`, `13@dsd.co`, `12@dsd.co`, пароль `Aa123`.
- Удаление файла БД сбрасывает данные и повторно запускает сиды.
- Валидация — zod-схемы в `server/schemas.js`; не дублировать проверки вручную без необходимости.

## API
- Все запросы клиента идут через `src/api/client.ts` с `credentials: 'include'`. Базовый URL — `VITE_API_BASE_URL` (fallback `http://localhost:5000`). Не хардкодить `fetch` с URL в компонентах.
- Эндпоинты: `GET /api/health`, `GET/POST /api/reviews`, `PUT/DELETE /api/reviews/:id`, `POST /api/register`, `POST /api/login`, `POST /api/logout`, `GET /api/me`.
- Создание и изменение рецензий требует авторизации; редактировать и удалять может автор или администратор.
- CORS ограничен `CLIENT_ORIGIN`, credentials включены. Cookie `SameSite=Lax`, `Secure` только при `NODE_ENV=production`.

## Фронтенд
- `AuthProvider` и `useAuth` — в `src/auth/`; модалка входа и формы там же.
- `ToastProvider` и `useToast` — в `src/components/ui/`; не использовать `alert`.
- Маршруты — в `src/App.tsx`; страницы — в `src/pages/`; layout — `src/components/layout/`; рецензии — `src/components/reviews/`.
- `/auth` — полноценная страница входа/профиля; модалка открывается из Header и при попытке написать рецензию без входа.
- Tailwind 4 настраивается через CSS, файла конфигурации нет. Глобальные стили — `src/index.css`. Фирменный фиолетовый `#8400FF`, шрифт Comfortaa (`.font-comfortaa`).
- Модалки используют `Modal.tsx` + framer-motion `AnimatePresence`; иконки — `lucide-react`.
- TypeScript строгий: `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`. Использовать `import type` и удалять неиспользуемый код.

## Примечания
- `front/README.md` — актуальная документация (запуск, API, env).
- CI и тестов нет; ESLint и Prettier настроены.
- Проект локальный: без Docker и внешнего хостинга. SQLite не рассчитан на несколько инстансов.
