import s from "./AppText.module.scss";
type AppTextTagName = "p" | "span";
type AppTextSize = "h2" | "l" | "m" | "s";

interface AppTextProps {
  text: string;
  TagName?: AppTextTagName;
  AppTextSize?: AppTextSize;
  classNames?: string;
}

export const AppText = ({
  text,
  TagName = "p",
  AppTextSize = "s",
  classNames,
}: AppTextProps) => {
  return (
    <TagName
      className={[s.appText, s[AppTextSize], classNames]
        .filter(Boolean)
        .join(" ")}
    >
      {text}
    </TagName>
  );
};
