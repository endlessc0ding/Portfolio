import type { ReactNode } from 'react';
import s from './Header.module.scss';

type HeaderProps = {
  btn: ReactNode;
  classNames?: string;
};
const navLinks = ['Home', 'Projects', 'Contacts'];
export const Header = ({ btn, classNames }: HeaderProps) => {
  return (
    <div className={[s.header, classNames].filter(Boolean).join(' ')}>
      <div>E-Code</div>
      <nav className={s.nav}>
        {navLinks.map((nL, i) => {
          return <li key={i}>{nL}</li>;
        })}
        {btn}
      </nav>
    </div>
  );
};
