import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { useToast } from '../ui/ToastContext';

const navItems = [
  { to: '/reviews', label: 'статьи' },
  { to: '/new-music', label: 'новинки' },
  { to: '/community', label: 'обсуждения' },
];

export const Header = () => {
  const { user, isRestoring, openAuthModal, logout } = useAuth();
  const { showToast } = useToast();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isMenuOpen]);

  const handleOpenAuth = () => {
    setIsMenuOpen(false);
    openAuthModal('login');
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logout();
      setIsMenuOpen(false);
      showToast('Вы вышли из аккаунта', 'info');
    } catch {
      showToast('Не удалось выйти. Попробуйте ещё раз.', 'error');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_4px_18.9px_-3px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="font-comfortaa text-xl font-bold sm:text-2xl">
          harmon<span className="text-[#8400FF]">ix</span>
        </Link>

        <nav className="hidden items-center gap-6 font-comfortaa text-base md:flex lg:text-lg">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className="underline-offset-4 hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isRestoring ? (
            <span className="h-9 w-20 animate-pulse rounded-xl bg-slate-100" aria-hidden="true" />
          ) : user ? (
            <div className="flex items-center gap-2">
              <span className="hidden max-w-[10rem] truncate font-comfortaa text-sm text-slate-600 sm:inline">
                {user.nickname}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex items-center gap-1.5 rounded-[12px] border border-black px-3 py-1.5 font-comfortaa text-sm text-black transition-colors hover:bg-slate-50 disabled:opacity-60 sm:text-base"
              >
                <LogOut size={16} />
                {isLoggingOut ? 'выходим...' : 'выйти'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleOpenAuth}
              className="cursor-pointer rounded-[12px] border border-black px-4 py-1.5 font-comfortaa text-sm font-normal text-black underline-offset-4 hover:underline sm:text-base"
            >
              войти
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="p-2 text-black md:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" className="border-t border-slate-100 px-4 py-3 md:hidden">
          {user && (
            <p className="px-2 pb-2 font-comfortaa text-sm text-slate-500">
              Вы вошли как <span className="font-bold text-black">{user.nickname}</span>
            </p>
          )}
          <ul className="flex flex-col gap-1 font-comfortaa">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-2 py-2 underline-offset-4 hover:bg-slate-50 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
