import type { ComponentType, SVGProps } from "react";
import s from "./AppIcon.module.scss";

interface AppIconProps {
  Svg: ComponentType<SVGProps<SVGSVGElement>>;
  classNames?: string;
}

export const AppIcon = ({ Svg, classNames }: AppIconProps) => (
  <Svg className={[s.appIcon, classNames].filter(Boolean).join(" ")} />
);
