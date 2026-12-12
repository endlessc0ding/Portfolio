import type { ReactNode } from "react";
import s from "./Header.module.scss";
import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { AppNavLink } from "@/shared/ui/AppNavLink/AppNavLink";

type HeaderProps = {
  btn: ReactNode;
  classNames?: string;
};
const navLinks = ["Home", "Projects", "Services", "Contacts"];
export const Header = ({ btn, classNames }: HeaderProps) => {
  return (
    <div className={[s.header, classNames].filter(Boolean).join(" ")}>
      <div className={s.container}>
        <AppLink to={"/"}>{"E-Code"}</AppLink>
        <nav className={s.nav}>
          {navLinks.map((nL, i) => {
            return (
              <li key={i}>
                <AppNavLink to="/">{nL}</AppNavLink>
              </li>
            );
          })}
          {btn}
        </nav>
      </div>
    </div>
  );
};
