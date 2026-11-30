import type { ReactNode } from 'react';

type SizeType = 'small' | 'middle' | 'large';
type ColorType = 'primary' | 'secondary';

interface ButtonProps {
  size?: SizeType;
  color?: ColorType;
  title: string;
  onClick: () => void;
  children?: ReactNode;
  disabled?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}

const sizeClasses: Record<SizeType, string> = {
  small: 'rounded-full px-4 py-1.5 text-sm',
  middle: 'rounded-[14px] px-4 py-2 text-base',
  large: 'min-h-[56px] rounded-[16px] px-5 py-3 text-base',
};

export const Button = ({
  size = 'middle',
  color = 'primary',
  title,
  onClick,
  children,
  disabled = false,
  type = 'button',
  className = '',
}: ButtonProps) => {
  const colorClasses = disabled
    ? 'cursor-not-allowed bg-gray-300 text-gray-500'
    : color === 'secondary'
      ? 'bg-slate-900 text-white hover:bg-slate-700'
      : 'bg-[#8400FF] text-white hover:bg-[#a442ff]';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`flex w-max items-center gap-2 font-comfortaa transition-colors duration-200 ${sizeClasses[size]} ${colorClasses} ${className}`}
    >
      <span>{title}</span>
      {children}
    </button>
  );
};
