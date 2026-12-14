import { MainPage } from "@/pages/MainPage/MainPage";
import { routesConfig } from "@/shared/config/routesConfig";
import { AppButton } from "@/shared/ui/AppButton/AppButton";
import { AppContainer } from "@/shared/ui/AppContainer/AppContainer";
import { Banner } from "@/widgets/Banner/Banner";
import { Contacts } from "@/widgets/Contacts/Contacts";
import { Footer } from "@/widgets/Footer/Footer";
import { Header } from "@/widgets/Header/Header";
import { Projects } from "@/widgets/Projects/Projects";
import { Services } from "@/widgets/Services/Services";
import { Skills } from "@/widgets/Skills/Skills";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";

interface AppProps {
  classNames?: string;
}
type ThemeType = "dark" | "light";
export const App = ({ classNames }: AppProps) => {
  const LOCAL_STORAGE_THEME_KEY = "portfolioTheme";
  useEffect(() => {
    const localTheme = localStorage.getItem(LOCAL_STORAGE_THEME_KEY) || "dark";
    setTheme(localTheme as ThemeType);
  }, []);
  const [theme, setTheme] = useState<ThemeType>("dark");
  const changeTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem(LOCAL_STORAGE_THEME_KEY, newTheme);
  };
  return (
    <div className={[`${theme}`, `app`, classNames].filter(Boolean).join(" ")}>
      <Header btn={<AppButton onClick={changeTheme}>Theme</AppButton>} />
      <AppContainer TagName="main">
        <Routes>
          {routesConfig.map((route, i) => {
            const { path, element, name } = route;
            return <Route key={name + i} path={path} element={element} />;
          })}
        </Routes>
      </AppContainer>
      <Footer />
    </div>
  );
};
