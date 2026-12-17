import { NavLink, type NavLinkProps } from "react-router";
import s from "./AppNavLink.module.scss";
import type { RoutePaths } from "@/shared/config/routesConfig";

type AppNavLinkVariant = "clear" | "underline";
interface AppNavLinkProps extends NavLinkProps {
  variant?: AppNavLinkVariant;
  to: RoutePaths;
  classNames?: string;
}

export const AppNavLink = ({
  children,
  variant = "clear",
  classNames,
  ...otherProps
}: AppNavLinkProps) => {
  return (
    <NavLink
      {...otherProps}
      className={[s.appNavLink, s[variant], classNames]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </NavLink>
  );
};
