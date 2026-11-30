import { Link } from 'react-router-dom';
import { MusicReviews } from '../components/reviews/MusicReviews';

export const Home = () => {
  return (
    <>
      <section className="bg-[linear-gradient(273.18deg,#8400FF_6.02%,#BD75FF_78.19%)] px-4 py-12 text-center text-white sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-5 font-comfortaa text-lg font-bold leading-relaxed text-shadow-lg/20 sm:text-xl lg:text-[25px]">
          <p>
            harmonix — платформа для тех, кто не равнодушен к музыке и ко всему, что с этим связано.
          </p>
          <p>
            Альбомы, синглы, саундтреки, концерты, любые звуки, которые вас заставляют чувствовать
            что-то отличное от безразличия
          </p>
          <p>пишите об этом всём на нашей платформе.</p>
        </div>
      </section>

      <MusicReviews />

      <div className="mx-auto mt-5 max-w-6xl px-4 sm:px-6">
        <Link
          to="/reviews"
          className="font-comfortaa text-lg font-medium text-[#8400FF] underline-offset-4 hover:underline sm:text-xl"
        >
          читать ещё
        </Link>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <h2 className="font-comfortaa text-[1.75rem] font-bold text-black">статьи</h2>
      </div>

      <div className="mx-auto mt-5 max-w-6xl px-4 sm:px-6">
        <Link
          to="/reviews"
          className="font-comfortaa text-lg font-medium text-[#8400FF] underline-offset-4 hover:underline sm:text-xl"
        >
          читать ещё
        </Link>
      </div>

      <section className="mt-8 bg-[linear-gradient(273.18deg,#BD75FF_6.02%,#8400FF_78.19%)] px-4 py-10 text-center sm:px-6 sm:py-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="font-comfortaa text-2xl font-bold text-white sm:text-[2rem]">
            обсуждения
          </h2>
          <p className="font-comfortaa text-base font-bold leading-relaxed text-white sm:text-xl">
            Хотите обсудить новый альбом? Или может историю какой-нибудь группы? Или у вас есть
            совершенная другая тема для обсуждения, связанная с музыкой? Перейдите в раздел
            обсуждений и создайте свою тему!
          </p>
          <Link
            to="/community"
            className="inline-flex items-center justify-center rounded-[20px] border-2 border-white px-6 py-2 font-comfortaa text-lg font-bold text-white underline-offset-4 hover:underline"
          >
            перейти в обсуждения
          </Link>
        </div>
      </section>
    </>
  );
};
