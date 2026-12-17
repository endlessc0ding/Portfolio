import { Link, type LinkProps } from "react-router";
import s from "./AppLink.module.scss";
import type { ReactNode } from "react";
import type { RoutePaths } from "@/shared/config/routesConfig";

type AppLinkVariant = "clear" | "underline";

interface AppLinkProps extends LinkProps {
  children: ReactNode;
  variant?: AppLinkVariant;
  to: RoutePaths | (string & {});
  classNames?: string;
}

export const AppLink = ({
  children,
  variant = "clear",
  classNames,
  ...otherProps
}: AppLinkProps) => {
  return (
    <Link
      {...otherProps}
      className={[s.appLink, s[variant], classNames].filter(Boolean).join(" ")}
    >
      {children}
    </Link>
  );
};
