type SizeType = 'small' | 'medium' | 'large' | 'title';
type ColorType = 'primary' | 'secondary' | 'none';

interface TextProps {
  size?: SizeType;
  color: ColorType;
  text: string;
  className?: string;
}

const sizeClasses: Record<SizeType, string> = {
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
  title: 'text-[1.75rem]',
};

const colorClasses: Record<ColorType, string> = {
  primary: 'text-black',
  secondary: 'text-white',
  none: '',
};

export const Text = ({ size = 'medium', color, text, className = '' }: TextProps) => {
  return (
    <span className={`font-comfortaa ${sizeClasses[size]} ${colorClasses[color]} ${className}`}>
      {text}
    </span>
  );
};
