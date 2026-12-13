import type { ReactNode } from "react";
import s from "./Header.module.scss";
import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { AppNavLink } from "@/shared/ui/AppNavLink/AppNavLink";
import { AppContainer } from "@/shared/ui/AppContainer/AppContainer";
import { useTranslation } from "react-i18next";
import { AppButton } from "@/shared/ui/AppButton/AppButton";

type HeaderProps = {
  btn: ReactNode;
  classNames?: string;
};
const navLinks = ["Home", "Projects", "Services", "Contacts"];
export const Header = ({ btn, classNames }: HeaderProps) => {
  const { t, i18n } = useTranslation();
  return (
    <div className={[s.header, classNames].filter(Boolean).join(" ")}>
      <AppContainer classNames={s.container}>
        <AppLink to={"/"}>{"E-Code"}</AppLink>

        <div>
          {btn}
          <AppButton
            onClick={() =>
              i18n.changeLanguage(i18n.language === "en" ? "ru" : "en")
            }
          >
            Lang
          </AppButton>
        </div>
        <nav className={s.nav}>
          {navLinks.map((nL, i) => {
            return (
              <li key={i + nL}>
                <AppNavLink to="/">{t(nL)}</AppNavLink>
              </li>
            );
          })}
        </nav>
      </AppContainer>
    </div>
  );
};
