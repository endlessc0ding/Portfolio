import { useTranslation } from "react-i18next";
import s from "./Banner.module.scss";
import Avatar from "@/shared/assets/ava.jpg";
import { AppText } from "@/shared/ui/AppText/AppText";
import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";

interface BannerProps {
  classNames?: string;
}

export const Banner = ({ classNames }: BannerProps) => {
  const { t } = useTranslation();
  return (
    <section className={[s.banner, classNames].filter(Boolean).join(" ")}>
      <div>
        <AppText text={t("Hi, I'm VI")} size="h0" />
        <AppTitle title={"Front-End Developer"} Tag="h1" />
        <AppText text={"I build things for web"} size="h3" />
      </div>
      <div className={s.wrapper}>
        <img className={s.ava} src={Avatar} alt="Avatar" />
      </div>
    </section>
  );
};
