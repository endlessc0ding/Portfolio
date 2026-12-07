import type { ButtonHTMLAttributes, ReactNode } from 'react';
import s from './AppButton.module.scss';

type AppButtonVariant = 'clear';
interface AppButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: AppButtonVariant;
  classNames?: string;
}

export const AppButton = ({
  children,
  variant = 'clear',
  classNames,
  ...otherProps
}: AppButtonProps) => {
  return (
    <button
      {...otherProps}
      className={[s.appButton, s[variant], classNames]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </button>
  );
};
