import type { ButtonHTMLAttributes, ReactNode } from "react";
import s from "./AppButton.module.scss";

type AppButtonVariant = "clear" | "outlined";
type AppButtonColorType = "primary" | "secondary" | "inverted";
interface AppButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: AppButtonVariant;
  colorType?: AppButtonColorType;
  active?: boolean;
  classNames?: string;
}

export const AppButton = ({
  children,
  variant = "clear",
  colorType = "primary",
  active = false,
  classNames,
  ...otherProps
}: AppButtonProps) => {
  return (
    <button
      {...otherProps}
      className={[
        s.appButton,
        s[variant],
        s[colorType],
        active && s.active,
        classNames,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
};
