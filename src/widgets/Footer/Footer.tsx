import { AppContainer } from "@/shared/ui/AppContainer/AppContainer";
import { Socials } from "../Socials/Socials";
import s from "./Footer.module.scss";

interface FooterProps {
  classNames?: string;
}

export const Footer = ({ classNames }: FooterProps) => {
  return (
    <footer className={[s.footer, classNames].filter(Boolean).join(" ")}>
      <AppContainer classNames={s.container}>
        <p>{`All Rights Reserved ${new Date().getFullYear()}`}</p>
        <Socials />
      </AppContainer>
    </footer>
  );
};
