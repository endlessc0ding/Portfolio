import { AppTitle } from '@/shared/ui/AppTitle/AppTitle';
import s from './Projects.module.scss';
import { AppButton } from '@/shared/ui/AppButton/AppButton';
import PortfolioImage from '@/shared/assets/projects/portfolioImage.png';

interface ProjectsProps {
  classNames?: string;
}
const tabsList = [
  'All',
  'React',
  'Vue',
  'React Native',
  'Node JS',
  // 'Next', "Nuxt"
];
const worksList = [
  {
    id: '1',
    imageUrl: PortfolioImage,
    title: 'Portfolio',
    techStack: ['html', 'sass', 'vite', 'react'],
    livePreview: 'https://github.com/endlessc0ding',
    viewCode: 'https://github.com/endlessc0ding',
  },
];
export const Projects = ({ classNames }: ProjectsProps) => {
  return (
    <section className={[s.$projects, classNames].filter(Boolean).join(' ')}>
      <AppTitle title="Projects" />
      <div className={s.tabs}>
        {tabsList.map((tabsItem) => (
          <AppButton key={tabsItem}>{tabsItem}</AppButton>
        ))}
      </div>

      <div className={s.works}>
        {Array.from({ length: 6 }, (_, i) => {
          const { id, title, imageUrl, techStack, livePreview, viewCode } =
            worksList[0];
          return (
            <div key={id + i} className={s.workItem}>
              <img className={s.worksItemImg} alt={title} src={imageUrl} />
              <AppTitle title={title} Tag="h3" />
              <p>
                <span>Teach Stack:</span>
                <span> {techStack.join(', ')}</span>
              </p>
              <div>
                <a href={livePreview} target="_blank">
                  Preview
                </a>
                <a href={viewCode} target="_blank">
                  Code
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
