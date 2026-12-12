import type { ReactNode } from "react";
import s from "./Header.module.scss";
import { AppLink } from "@/shared/ui/AppLink/AppLink";

type HeaderProps = {
  btn: ReactNode;
  classNames?: string;
};
const navLinks = ["Home", "Projects", "Services", "Contacts"];
export const Header = ({ btn, classNames }: HeaderProps) => {
  return (
    <div className={[s.header, classNames].filter(Boolean).join(" ")}>
      <AppLink to={"/"}>{"E-Code"}</AppLink>
      <nav className={s.nav}>
        {navLinks.map((nL, i) => {
          return <li key={i}>{nL}</li>;
        })}
        {btn}
      </nav>
    </div>
  );
};
