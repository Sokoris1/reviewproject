export const apiNotFound = (req, res) => {
  res.status(404).json({ error: 'Не найдено' });
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);

  const status = err.status || 500;
  const message = status >= 500 ? 'Внутренняя ошибка сервера' : err.message;

  res.status(status).json({ error: message });
};
