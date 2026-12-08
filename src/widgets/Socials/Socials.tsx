import s from './Socials.module.scss';

interface SocialsProps {
  classNames?: string;
}
const socialsIcons = ['gh', 'tg', 'inst', 'vk'];
export const Socials = ({ classNames }: SocialsProps) => {
  return (
    <div className={[s.socials, classNames].filter(Boolean).join(' ')}>
      {socialsIcons.map((icon, i) => {
        return <p key={i}>{icon}</p>;
      })}
    </div>
  );
};
