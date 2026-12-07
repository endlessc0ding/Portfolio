import s from './Banner.module.scss';
import Avatar from '@/shared/assets/ava.jpg';

interface BannerProps {
  classNames?: string;
}

export const Banner = ({ classNames }: BannerProps) => {
  return (
    <section className={[s.banner, classNames].filter(Boolean).join(' ')}>
      <div>
        <p>Hi, I'm VI</p>
        <h1>Front-End Developer</h1>
      </div>
      <div className={s.wrapper}>
        <img className={s.ava} src={Avatar} alt="Avatar" />
      </div>
    </section>
  );
};
