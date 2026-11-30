# harmonix

Платформа для музыкальных рецензий: React + TypeScript + Vite, Express API и SQLite.

## Стек

- React 19, TypeScript, Vite 7
- Tailwind CSS 4 (настройка через CSS, без `tailwind.config.js`)
- React Router 7, framer-motion, lucide-react
- Express 5, SQLite (`better-sqlite3`), JWT в httpOnly-cookie
- Zod, bcryptjs, helmet, express-rate-limit

## Структура

```text
front/
├── server/
│   ├── index.js              # Express, статика, запуск
│   ├── db.js                 # SQLite, схема, сиды
│   ├── auth.js               # пароли, JWT, cookie
│   ├── schemas.js            # zod-схемы
│   ├── middleware/           # авторизация и ошибки
│   ├── routes/               # auth и reviews
│   └── data/                 # harmonix.db (не коммитится)
├── src/
│   ├── api/                  # клиент API и типы
│   ├── auth/                 # AuthProvider, формы, модалка
│   ├── components/
│   │   ├── layout/           # Header, Footer
│   │   ├── reviews/          # список и форма рецензий
│   │   └── ui/               # Modal, Toast, кнопки, страницы
│   ├── pages/
│   ├── App.tsx
│   └── index.css
└── .env.example
```

## Запуск

Требуется Node.js 20.19+.

```bash
cd front
npm install
```

Создайте `.env` на основе `.env.example` при необходимости (в PowerShell: `Copy-Item .env.example .env`).

В первом терминале — API:

```bash
npm run server
```

Во втором — сайт:

```bash
npm run dev
```

- Сайт: http://localhost:5173
- API: http://localhost:5000

Демо-аккаунты: `14@dsd.co`, `13@dsd.co`, `12@dsd.co`, пароль `Aa123`.

## Переменные окружения

| Переменная          | Назначение                              | По умолчанию                 |
| ------------------- | --------------------------------------- | ---------------------------- |
| `VITE_API_BASE_URL` | Адрес API для клиента                   | `http://localhost:5000`      |
| `PORT`              | Порт API                                | `5000`                       |
| `CLIENT_ORIGIN`     | Origin клиента для CORS                 | `http://localhost:5173`      |
| `JWT_SECRET`        | Секрет для подписи токенов              | dev-значение                 |
| `DATABASE_PATH`     | Путь к SQLite-базе                      | `server/data/harmonix.db`    |

В production `JWT_SECRET` обязателен.

## Скрипты

| Команда                | Что делает                                      |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Dev-сервер Vite                                 |
| `npm run server`       | API с авто-перезапуском (`node --watch`)        |
| `npm run start`        | API без watch; раздаёт `dist`, если он собран   |
| `npm run build`        | Проверка типов и production-сборка              |
| `npm run typecheck`    | Только проверка типов                           |
| `npm run lint`         | ESLint                                          |
| `npm run format`       | Форматирование Prettier                         |
| `npm run format:check` | Проверка форматирования                         |
| `npm run preview`      | Предпросмотр production-сборки Vite             |

Перед завершением изменений: `npm run lint && npm run typecheck && npm run build`.

Локальный production-режим:

```bash
npm run build
npm run start
```

Приложение и API будут доступны на http://localhost:5000.

## API

| Метод    | Путь               | Доступ                  |
| -------- | ------------------ | ----------------------- |
| `GET`    | `/api/health`      | Все                     |
| `GET`    | `/api/reviews`     | Все                     |
| `POST`   | `/api/reviews`     | Авторизованные          |
| `PUT`    | `/api/reviews/:id` | Автор или администратор |
| `DELETE` | `/api/reviews/:id` | Автор или администратор |
| `POST`   | `/api/register`    | Все                     |
| `POST`   | `/api/login`       | Все                     |
| `POST`   | `/api/logout`      | Все                     |
| `GET`    | `/api/me`          | Авторизованные          |

## Ограничения

- Данные хранятся в SQLite; удаление `server/data/harmonix.db` сбрасывает базу и запускает сиды.
- Нет подтверждения email, восстановления пароля и модерации.
- Тестов и CI пока нет.
