import s from "./AppText.module.scss";
type AppTextTagName = "p" | "span";
type AppTextSize = "h0" | "h3" | "l" | "m" | "s";

interface AppTextProps {
  text: string;
  TagName?: AppTextTagName;
  size?: AppTextSize;
  classNames?: string;
}

export const AppText = ({
  text,
  TagName = "p",
  size = "s",
  classNames,
}: AppTextProps) => {
  return (
    <TagName
      className={[s.appText, s[size], classNames].filter(Boolean).join(" ")}
    >
      {text}
    </TagName>
  );
};
