import { useTranslation } from "react-i18next";
import s from "./NotFoundPage.module.scss";
import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";

interface NotFoundPageProps {
  classNames?: string;
}

export const NotFoundPage = ({ classNames }: NotFoundPageProps) => {
  const { t } = useTranslation();
  return (
    <div className={[s.notFoundPage, classNames].filter(Boolean).join(" ")}>
      <AppTitle title={t("404")} TagName="h1" />
      <p>{t("Page not found")}</p>
      <AppLink to={"/"}>
        {"<<< "}
        {t("Home")}
      </AppLink>
    </div>
  );
};
