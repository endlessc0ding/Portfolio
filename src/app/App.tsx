import { AppButton } from "@/shared/ui/AppButton/AppButton";
import { AppContainer } from "@/shared/ui/AppContainer/AppContainer";
import { Banner } from "@/widgets/Banner/Banner";
import { Contacts } from "@/widgets/Contacts/Contacts";
import { Footer } from "@/widgets/Footer/Footer";
import { Header } from "@/widgets/Header/Header";
import { Projects } from "@/widgets/Projects/Projects";
import { Services } from "@/widgets/Services/Services";
import { Skills } from "@/widgets/Skills/Skills";
import { useState } from "react";

interface AppProps {
  classNames?: string;
}

export const App = ({ classNames }: AppProps) => {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  return (
    <div className={[`${theme}`, `app`, classNames].filter(Boolean).join(" ")}>
      <Header
        btn={
          <AppButton
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            Theme
          </AppButton>
        }
      />
      <AppContainer TagName="main">
        <Banner />
        <Skills />
        <Projects />
        <Services />
        <Contacts />
        <Footer />
      </AppContainer>
    </div>
  );
};
