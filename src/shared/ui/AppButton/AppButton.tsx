import type { ButtonHTMLAttributes, ReactNode } from "react";
import s from "./AppButton.module.scss";

type AppButtonVariant = "clear";
interface AppButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: AppButtonVariant;
  active?: boolean;
  classNames?: string;
}

export const AppButton = ({
  children,
  variant = "clear",
  active = false,
  classNames,
  ...otherProps
}: AppButtonProps) => {
  return (
    <button
      {...otherProps}
      className={[s.appButton, s[variant], active && s.active, classNames]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
};
