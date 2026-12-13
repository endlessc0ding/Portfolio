import type { ReactNode } from "react";
import s from "./AppContainer.module.scss";
type AppContainerTagName = "main" | "div";
interface AppContainerProps {
  children: ReactNode;
  TagName?: AppContainerTagName;
  classNames?: string;
}

export const AppContainer = ({
  children,
  TagName = "div",
  classNames,
}: AppContainerProps) => {
  const tagClass = `tagName${TagName.charAt(0).toUpperCase()}${TagName.slice(1)}`;
  return (
    <TagName
      className={[s.appContainer, s[tagClass], classNames]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </TagName>
  );
};
