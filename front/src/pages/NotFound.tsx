import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 py-20 text-center font-comfortaa">
      <p className="text-6xl font-bold text-[#8400FF]">404</p>
      <h1 className="text-2xl font-bold text-slate-900">Страница не найдена</h1>
      <p className="text-slate-600">Возможно, она была удалена или вы ошиблись в адресе.</p>
      <Link
        to="/"
        className="rounded-xl bg-[#8400FF] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#a442ff]"
      >
        На главную
      </Link>
    </section>
  );
};
