import { Link, type LinkProps } from 'react-router';
import s from './AppLink.module.scss';
import type { ReactNode } from 'react';

interface AppLinkProps extends LinkProps {
  children: ReactNode;
  classNames?: string;
}

export const AppLink = ({
  children,
  classNames,
  ...otherProps
}: AppLinkProps) => {
  return (
    <Link
      {...otherProps}
      className={[s.appLink, classNames].filter(Boolean).join(' ')}
    >
      {children}
    </Link>
  );
};
