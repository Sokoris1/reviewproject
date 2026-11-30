import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const footerColumns = [
  [
    { to: '/policy', label: 'политика конфиденциальности' },
    { to: '/terms', label: 'условия пользования' },
    { to: '/contacts', label: 'контакты' },
  ],
  [
    { to: '/auth', label: 'войти' },
    { to: '/about', label: 'о нас' },
    { to: '/reviews', label: 'статьи' },
  ],
];

export const Footer = () => {
  const { user } = useAuth();

  return (
    <footer className="bg-black font-comfortaa text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div className="max-w-xl text-base sm:text-lg">
          <p className="italic">
            <Link to="/" className="font-bold">
              harmon<span className="text-[#8400FF]">ix</span>
            </Link>{' '}
            — платформа для тех, кто не равнодушен к музыке и ко всему, что с этим связано.
          </p>
          <p className="mt-4 text-sm text-gray-400">harmonix @ 2026</p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm">
          {footerColumns.map((column) => (
            <ul key={column[0].to} className="space-y-2">
              {column.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white underline-offset-4 decoration-[#8400FF] hover:underline"
                  >
                    {link.to === '/auth' ? (user ? 'профиль' : 'войти') : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </footer>
  );
};
