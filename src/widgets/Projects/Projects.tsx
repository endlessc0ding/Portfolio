import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import s from "./Projects.module.scss";
import { AppButton } from "@/shared/ui/AppButton/AppButton";
import PortfolioImage from "@/shared/assets/projects/portfolioImage.png";
import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { AppText } from "@/shared/ui/AppText/AppText";
import { useState } from "react";

interface ProjectsProps {
  classNames?: string;
}
const tabsList = ["All", "React", "Vue", "React Native", "Node JS"] as const;
// 'Next', "Nuxt","Electrone",

const worksList = [
  {
    id: "1",
    imageUrl: PortfolioImage,
    title: "Portfolio",
    techStack: ["HTML", "Sass", "Vite", "React"],
    livePreview: "https://github.com/endlessc0ding",
    viewCode: "https://github.com/endlessc0ding",
  },
];
type TabListType = (typeof tabsList)[number];

export const Projects = ({ classNames }: ProjectsProps) => {
  const [tab, setTab] = useState<TabListType>("All");
  return (
    <section className={[s.$projects, classNames].filter(Boolean).join(" ")}>
      <AppTitle title="Projects" />
      <div className={s.tabs}>
        {tabsList.map((tabsItem) => (
          <AppButton
            active={tab === tabsItem}
            onClick={() => setTab(tabsItem)}
            key={tabsItem}
          >
            {tabsItem}
          </AppButton>
        ))}
      </div>

      <div className={s.works}>
        {Array.from({ length: 6 }, (_, i) => {
          const { id, title, imageUrl, techStack, livePreview, viewCode } =
            worksList[0];
          return (
            <div key={id + i} className={s.workItem}>
              <img className={s.worksItemImg} alt={title} src={imageUrl} />
              <div className={s.content}>
                <AppTitle title={title} Tag="h3" />
                <p>
                  <AppText
                    text={"Teach Stack:"}
                    TagName="span"
                    colorType="secondary"
                  />
                  <span> {techStack.join(", ")}</span>
                </p>
                <div className={s.links}>
                  <AppLink variant="underline" to={livePreview} target="_blank">
                    Live Preview
                  </AppLink>
                  <AppLink variant="underline" to={viewCode} target="_blank">
                    Code
                  </AppLink>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <a href=""></a>
    </section>
  );
};
