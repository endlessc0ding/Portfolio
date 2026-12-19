import { AppLink } from "@/shared/ui/AppLink/AppLink";

import s from "./ProjectItem.module.scss";
import { AppText } from "@/shared/ui/AppText/AppText";
import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import type { WorkItemType } from "../Projects";

interface ProjectItemProps {
  workItem: WorkItemType;
  classNames?: string;
}

export const ProjectItem = ({ workItem, classNames }: ProjectItemProps) => {
  const { id, title, imageUrl, techStack, livePreview, viewCode } = workItem;
  return (
    <div
      className={[s.projectItem, classNames].filter(Boolean).join(" ")}
      key={id}
    >
      <img className={s.worksItemImg} alt={title} src={imageUrl} />
      <div className={s.content}>
        <AppTitle title={title} TagName="h3" />
        <p>
          <AppText text={"Teach Stack:"} TagName="span" colorType="secondary" />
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
};
