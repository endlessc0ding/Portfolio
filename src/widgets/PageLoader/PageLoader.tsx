import { Loader } from "@/shared/ui/Loader/Loader";
import s from "./PageLoader.module.scss";

interface PageLoaderProps {
  classNames?: string;
}

export const PageLoader = ({ classNames }: PageLoaderProps) => {
  return (
    <div className={[s.pageLoader, classNames].filter(Boolean).join(" ")}>
      <Loader />
    </div>
  );
};
