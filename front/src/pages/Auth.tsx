import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { Login } from '../auth/Login';
import { Register } from '../auth/Register';
import { useToast } from '../components/ui/ToastContext';

type AuthMode = 'login' | 'register';

export const Auth = () => {
  const { user, isRestoring, logout } = useAuth();
  const { showToast } = useToast();
  const [mode, setMode] = useState<AuthMode>('login');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logout();
      showToast('Вы вышли из аккаунта', 'info');
    } catch {
      showToast('Не удалось выйти. Попробуйте ещё раз.', 'error');
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isRestoring) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-4 py-12 sm:px-6">
        <p className="font-comfortaa text-slate-500">Загрузка профиля...</p>
      </section>
    );
  }

  if (user) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-12 sm:px-6">
        <div className="w-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
          <div className="bg-[linear-gradient(273.18deg,#8400FF_6.02%,#BD75FF_78.19%)] px-6 py-8 text-white sm:px-8">
            <p className="font-comfortaa text-sm text-white/80">Аккаунт harmonix</p>
            <h1 className="mt-1 font-comfortaa text-3xl font-bold">{user.nickname}</h1>
          </div>

          <div className="space-y-2 p-6 font-comfortaa sm:p-8">
            <p className="text-slate-600">
              Вы вошли как <span className="font-bold text-slate-900">{user.mail}</span>
            </p>
            <p className="text-sm text-slate-500">
              Роль: {user.role === 'admin' ? 'администратор' : 'пользователь'}
            </p>

            <div className="flex flex-wrap gap-3 pt-5">
              <Link
                to="/reviews"
                className="rounded-xl bg-[#8400FF] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#a442ff]"
              >
                К рецензиям
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
              >
                <LogOut size={18} />
                {isLoggingOut ? 'Выходим...' : 'Выйти'}
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto grid min-h-[70vh] max-w-5xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_400px]">
      <div className="rounded-3xl bg-[linear-gradient(273.18deg,#8400FF_6.02%,#BD75FF_78.19%)] p-8 text-white sm:p-10">
        <h1 className="font-comfortaa text-3xl font-bold leading-tight sm:text-4xl">
          Ваша музыка. Ваши рецензии.
        </h1>
        <p className="mt-4 max-w-md font-comfortaa text-base leading-relaxed text-white/90 sm:text-lg">
          Войдите, чтобы публиковать рецензии, редактировать их и обсуждать музыку вместе с
          сообществом harmonix.
        </p>
      </div>

      <div className="flex justify-center">
        {mode === 'login' ? (
          <Login onSwitchToRegister={() => setMode('register')} />
        ) : (
          <Register onSwitchToLogin={() => setMode('login')} />
        )}
      </div>
    </section>
  );
};
