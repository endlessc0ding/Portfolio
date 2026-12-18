import { routesConfig } from "@/shared/config/routesConfig";
import { AppButton } from "@/shared/ui/AppButton/AppButton";
import { AppContainer } from "@/shared/ui/AppContainer/AppContainer";
import { Loader } from "@/shared/ui/Loader/Loader";

import { Footer } from "@/widgets/Footer/Footer";
import { Header } from "@/widgets/Header/Header";

import { Suspense, useEffect, useState } from "react";
import { Route, Routes } from "react-router";

interface AppProps {
  classNames?: string;
}
type ThemeType = "dark" | "light";
export const App = ({ classNames }: AppProps) => {
  const LOCAL_STORAGE_THEME_KEY = "portfolioTheme";
  const [theme, setTheme] = useState<ThemeType>("dark");
  useEffect(() => {
    const localTheme = localStorage.getItem(LOCAL_STORAGE_THEME_KEY) || "dark";
    setTheme(localTheme as ThemeType);
    document.body.classNames = "dark";
  }, []);

  const changeTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem(LOCAL_STORAGE_THEME_KEY, newTheme);
    document.body.classNames = newTheme;
  };
  return (
    <div className={[`${theme}`, `app`, classNames].filter(Boolean).join(" ")}>
      <Header btn={<AppButton onClick={changeTheme}>Theme</AppButton>} />
      <AppContainer TagName="main">
        <Suspense fallback={<Loader />}>
          <Routes>
            {routesConfig.map((route, i) => {
              const { path, element, name } = route;
              return <Route key={name + i} path={path} element={element} />;
            })}
          </Routes>
        </Suspense>
      </AppContainer>
      <Footer />
    </div>
  );
};
