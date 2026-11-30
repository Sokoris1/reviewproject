import { z } from 'zod';

const nickname = z
  .string()
  .trim()
  .min(2, 'Никнейм должен содержать минимум 2 символа')
  .max(32, 'Никнейм должен содержать не больше 32 символов');

const mail = z.string().trim().email('Некорректный email').max(120, 'Email слишком длинный');

const password = z
  .string()
  .min(6, 'Пароль должен содержать минимум 6 символов')
  .max(72, 'Пароль слишком длинный')
  .regex(/[a-z]/, 'Пароль должен содержать строчную букву')
  .regex(/[A-Z]/, 'Пароль должен содержать заглавную букву')
  .regex(/\d/, 'Пароль должен содержать цифру');

export const registerSchema = z.object({
  nickname,
  mail,
  password,
});

export const loginSchema = z.object({
  mail,
  password: z.string().min(1, 'Введите пароль'),
});

const reviewFields = {
  artist: z
    .string()
    .trim()
    .min(1, 'Укажите исполнителя')
    .max(120, 'Название исполнителя слишком длинное'),
  album: z.string().trim().min(1, 'Укажите альбом').max(120, 'Название альбома слишком длинное'),
  title: z
    .string()
    .trim()
    .min(1, 'Напишите текст рецензии')
    .max(2000, 'Рецензия должна содержать не больше 2000 символов'),
};

export const reviewSchema = z.object(reviewFields);
