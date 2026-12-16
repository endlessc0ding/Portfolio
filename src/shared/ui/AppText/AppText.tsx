import s from "./AppText.module.scss";
type AppTextTagName = "p" | "span";
type AppTextSize = "h0" | "h3" | "l" | "m" | "s";
type AppTextColorType = "primary" | "secondary";

interface AppTextProps {
  text: string;
  TagName?: AppTextTagName;
  size?: AppTextSize;
  colorType?: AppTextColorType;
  classNames?: string;
}

export const AppText = ({
  text,
  TagName = "p",
  size = "s",
  colorType = "primary",
  classNames,
}: AppTextProps) => {
  return (
    <TagName
      className={[s.appText, s[size], s[colorType], classNames]
        .filter(Boolean)
        .join(" ")}
    >
      {text}
    </TagName>
  );
};
