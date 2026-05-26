import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

export function ActionButton({ children, className = '', variant = 'primary', ...props }: ActionButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-slate-950 shadow-glow hover:brightness-110'
      : 'border border-white/15 bg-white/5 text-white hover:bg-white/10';

  return (
    <button
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ease-out ${styles} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
