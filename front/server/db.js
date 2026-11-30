import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import Database from 'better-sqlite3';

const serverDir = path.dirname(fileURLToPath(import.meta.url));
const defaultPath = path.join(serverDir, 'data', 'harmonix.db');
const databasePath = process.env.DATABASE_PATH
  ? path.resolve(process.cwd(), process.env.DATABASE_PATH)
  : defaultPath;

fs.mkdirSync(path.dirname(databasePath), { recursive: true });

export const db = new Database(databasePath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nickname TEXT NOT NULL UNIQUE COLLATE NOCASE,
    mail TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    artist TEXT NOT NULL,
    album TEXT NOT NULL,
    title TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_reviews_user ON reviews(user_id);
  CREATE INDEX IF NOT EXISTS idx_reviews_created ON reviews(created_at DESC);
`);

export const publicUser = (row) => ({
  id: row.id,
  nickname: row.nickname,
  mail: row.mail,
  role: row.role,
  createdAt: row.created_at,
});

const reviewSelect = `
  SELECT
    r.id,
    r.artist,
    r.album,
    r.title,
    r.created_at AS createdAt,
    u.id AS authorId,
    u.nickname AS authorNickname
  FROM reviews r
  JOIN users u ON u.id = r.user_id
`;

const mapReview = (row) => ({
  id: row.id,
  artist: row.artist,
  album: row.album,
  title: row.title,
  createdAt: row.createdAt,
  author: {
    id: row.authorId,
    nickname: row.authorNickname,
  },
});

export const findUserByMail = (mail) => db.prepare('SELECT * FROM users WHERE mail = ?').get(mail);

export const findUserByNickname = (nickname) =>
  db.prepare('SELECT * FROM users WHERE nickname = ?').get(nickname);

export const findUserById = (id) => db.prepare('SELECT * FROM users WHERE id = ?').get(id);

export const createUser = ({ nickname, mail, passwordHash, role = 'user' }) => {
  const result = db
    .prepare('INSERT INTO users (nickname, mail, password_hash, role) VALUES (?, ?, ?, ?)')
    .run(nickname, mail, passwordHash, role);

  return findUserById(result.lastInsertRowid);
};

export const listUsers = () =>
  db
    .prepare('SELECT id, nickname, mail, role, created_at FROM users ORDER BY id')
    .all()
    .map(publicUser);

export const listReviews = () =>
  db.prepare(`${reviewSelect} ORDER BY r.id DESC`).all().map(mapReview);

export const findReviewById = (id) => {
  const row = db.prepare(`${reviewSelect} WHERE r.id = ?`).get(id);
  return row ? mapReview(row) : null;
};

export const createReview = ({ userId, artist, album, title }) => {
  const result = db
    .prepare('INSERT INTO reviews (user_id, artist, album, title) VALUES (?, ?, ?, ?)')
    .run(userId, artist, album, title);

  return findReviewById(result.lastInsertRowid);
};

export const updateReview = (id, { artist, album, title }) => {
  db.prepare('UPDATE reviews SET artist = ?, album = ?, title = ? WHERE id = ?').run(
    artist,
    album,
    title,
    id,
  );

  return findReviewById(id);
};

export const deleteReview = (id) => {
  const result = db.prepare('DELETE FROM reviews WHERE id = ?').run(id);
  return result.changes > 0;
};

const seedUsers = [
  { nickname: 'test1', mail: '14@dsd.co', role: 'admin' },
  { nickname: 'test2', mail: '13@dsd.co', role: 'admin' },
  { nickname: 'test3', mail: '12@dsd.co', role: 'admin' },
];

const seedReviews = [
  {
    artist: 'Radiohead',
    album: 'OK Computer',
    title: 'Альбом, изменивший представление о музыке.',
  },
  {
    artist: 'System of a Down',
    album: 'Toxicity',
    title: 'Моментальная классика ню-метала.',
  },
  {
    artist: 'Akai Ko-En',
    album: 'Toumei Nanoka Kuro Nanoka',
    title: 'Синергия шума и красивейшей мелодии.',
  },
  {
    artist: 'Ляпис Трубецкой',
    album: 'Весёлые картинки',
    title: 'Самая проницательная и уникальная работа группы.',
  },
];

export async function seedDatabase() {
  const userCount = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;

  if (userCount === 0) {
    const passwordHash = await bcrypt.hash('Aa123', 10);
    const insertUser = db.prepare(
      'INSERT INTO users (nickname, mail, password_hash, role) VALUES (?, ?, ?, ?)',
    );

    for (const user of seedUsers) {
      insertUser.run(user.nickname, user.mail, passwordHash, user.role);
    }
  }

  const reviewCount = db.prepare('SELECT COUNT(*) AS count FROM reviews').get().count;

  if (reviewCount === 0) {
    const author = db.prepare('SELECT id FROM users ORDER BY id LIMIT 1').get();
    if (!author) return;

    const insertReview = db.prepare(
      'INSERT INTO reviews (user_id, artist, album, title) VALUES (?, ?, ?, ?)',
    );

    for (const review of seedReviews) {
      insertReview.run(author.id, review.artist, review.album, review.title);
    }
  }
}
