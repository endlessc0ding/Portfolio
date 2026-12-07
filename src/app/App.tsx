import { Banner } from '@/widgets/Banner/Banner';
import { Header } from '@/widgets/Header/Header';
import { Projects } from '@/widgets/Projects/Projects';
import { Skills } from '@/widgets/Skills/Skills';

interface AppProps {
  classNames?: string;
}

export const App = ({ classNames }: AppProps) => {
  return (
    <div className={[classNames].filter(Boolean).join(' ')}>
      <Header />
      <main>
        <Banner />
        <Skills />
        <Projects />
      </main>
    </div>
  );
};
