import { Banner } from "@/widgets/Banner/Banner";
import { Header } from "@/widgets/Header/Header";

type AppProps = {
  classNames?: string;
};

export const App = ({ classNames }: AppProps) => {
  return (
    <div className={[classNames].filter(Boolean).join(' ')}>
      <Header />
      <main>
        <Banner />
      </main>
    </div>
  );
};
