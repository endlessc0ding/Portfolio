import type { InputHTMLAttributes } from "react";
import s from "./AppInput.module.scss";

interface AppInputProps extends InputHTMLAttributes<HTMLInputElement> {
  classNames?: string;
}

export const AppInput = ({ classNames, ...otherProps }: AppInputProps) => {
  return (
    <div className={[s.appInputWrapper].filter(Boolean).join(" ")}>
      <input
        {...otherProps}
        className={[s.appInput, classNames].filter(Boolean).join(" ")}
      />
    </div>
  );
};
