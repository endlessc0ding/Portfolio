import { Socials } from '../Socials/Socials';
import s from './Footer.module.scss';

interface FooterProps {
  classNames?: string;
}

export const Footer = ({ classNames }: FooterProps) => {
  return (
    <footer className={[s.footer, classNames].filter(Boolean).join(' ')}>
      <p>{`All Rights Reserved ${new Date().getFullYear()}`}</p>
      <Socials />
    </footer>
  );
};
