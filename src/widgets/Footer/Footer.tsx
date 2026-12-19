import { AppContainer } from "@/shared/ui/AppContainer/AppContainer";
import { Socials } from "../Socials/Socials";
import s from "./Footer.module.scss";
import { useTranslation } from "react-i18next";

interface FooterProps {
  classNames?: string;
}

export const Footer = ({ classNames }: FooterProps) => {
  const { t } = useTranslation();
  return (
    <footer className={[s.footer, classNames].filter(Boolean).join(" ")}>
      <AppContainer classNames={s.container}>
        <p>{`${t("All Rights Reserved")} ${new Date().getFullYear()}`}</p>
        <Socials />
      </AppContainer>
    </footer>
  );
};
