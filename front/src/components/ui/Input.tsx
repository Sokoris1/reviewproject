import type { ChangeEvent } from 'react';

type SizeType = 'small' | 'medium' | 'large';
type ColorType = 'primary' | 'secondary';

interface InputProps {
  type?: string;
  size?: SizeType;
  color?: ColorType;
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  id?: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
  'aria-label'?: string;
}

const sizeClasses: Record<SizeType, string> = {
  small: 'rounded px-2 py-1 text-sm',
  medium: 'rounded-md px-3 py-2 text-base',
  large: 'rounded-lg px-4 py-3 text-lg',
};

const colorClasses: Record<ColorType, string> = {
  primary: 'border-purple-300 focus:border-purple-500 focus:ring-purple-200',
  secondary: 'border-blue-300 focus:border-blue-500 focus:ring-blue-200',
};

export const Input = ({
  type = 'text',
  size = 'medium',
  color = 'primary',
  placeholder,
  className = '',
  value,
  onChange,
  name,
  id,
  autoComplete,
  required,
  disabled,
  'aria-label': ariaLabel,
}: InputProps) => {
  return (
    <input
      type={type}
      id={id}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      required={required}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`block w-full border font-comfortaa transition-colors duration-200 focus:ring-2 focus:outline-none ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
    />
  );
};
