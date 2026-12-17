import s from "./Loader.module.scss";

interface LoaderProps {
  classNames?: string;
}

export const Loader = ({ classNames }: LoaderProps) => {
  return (
    <div
      className={[s.loader, s.ellipsis, classNames].filter(Boolean).join(" ")}
    >
      <div />
      <div />
      <div />
      <div />
    </div>
  );
};
