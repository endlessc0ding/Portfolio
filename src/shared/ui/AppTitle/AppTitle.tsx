import s from "./AppTitle.module.scss";
type AppTitleTag = "h1" | "h2" | "h3";
interface AppTitleProps {
  title: string;
  Tag?: AppTitleTag;
  classNames?: string;
}

export const AppTitle = ({ title, Tag = "h2", classNames }: AppTitleProps) => {
  return (
    <Tag
      data-text={title}
      className={[s.appTitle, classNames].filter(Boolean).join(" ")}
    >
      {title}
    </Tag>
  );
};
