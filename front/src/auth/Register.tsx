import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { ApiError } from '../api/client';
import { useAuth } from './AuthContext';
import { useToast } from '../components/ui/ToastContext';

interface RegisterProps {
  onSwitchToLogin: () => void;
  onSuccess?: () => void;
}

export const Register = ({ onSwitchToLogin, onSuccess }: RegisterProps) => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const [nick, setNick] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (!nick.trim() || !email.trim() || !password.trim()) {
      setError('Пожалуйста, заполните все поля');
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
    if (password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      return;
    }

    if (!passwordRegex.test(password)) {
      setError(
        'Пароль должен содержать хотя бы одну заглавную букву, одну строчную букву и одну цифру',
      );
      return;
    }

    setLoading(true);
    setError('');
    try {
      const user = await register(nick.trim(), email.trim(), password.trim());
      showToast(`Аккаунт создан. Добро пожаловать, ${user.nickname}!`, 'success');
      onSuccess?.();
    } catch (error) {
      setError(error instanceof ApiError ? error.message : 'Произошла ошибка при регистрации');
      console.error('Register error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="flex w-full max-w-[400px] flex-col justify-between rounded-lg bg-white p-6 font-comfortaa shadow-md sm:min-h-[450px] sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        handleRegister();
      }}
    >
      <h2 className="mb-6 text-center text-2xl font-bold">Регистрация</h2>

      {error && (
        <div className="mb-4 rounded border border-red-400 bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Никнейм"
          value={nick}
          onChange={(e) => setNick(e.target.value)}
          autoComplete="nickname"
          maxLength={32}
          required
          className="w-full rounded-md border border-purple-300 px-3 py-2 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
        />
      </div>

      <div className="mb-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          maxLength={120}
          required
          className="w-full rounded-md border border-purple-300 px-3 py-2 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
        />
      </div>

      <div className="relative mb-4">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          maxLength={72}
          required
          className="w-full rounded-md border border-purple-300 px-3 py-2 pr-10 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
          className="absolute right-2 top-1/2 -translate-y-1/2 transform text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          {showPassword ? <EyeOff /> : <Eye />}
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full rounded-lg px-4 py-3 font-medium transition-colors duration-200 ${
          loading
            ? 'cursor-not-allowed bg-gray-300 text-gray-500'
            : 'bg-[#8400FF] text-white hover:bg-[#a442ff]'
        }`}
      >
        {loading ? 'Регистрация...' : 'Зарегистрироваться'}
      </button>
      <p className="pt-3">
        Уже есть аккаунт?{' '}
        <button type="button" onClick={onSwitchToLogin} className="text-[#8400FF] hover:underline">
          Войти
        </button>
      </p>
    </form>
  );
};
