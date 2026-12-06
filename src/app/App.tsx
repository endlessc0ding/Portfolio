import { Banner } from '@/widgets/Banner/Banner';
import { Header } from '@/widgets/Header/Header';
import { Skills } from '@/widgets/Skills/Skills';

type AppProps = {
  classNames?: string;
};

export const App = ({ classNames }: AppProps) => {
  return (
    <div className={[classNames].filter(Boolean).join(' ')}>
      <Header />
      <main>
        <Banner />
        <Skills />
      </main>
    </div>
  );
};
