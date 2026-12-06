import type { ComponentType, SVGProps } from 'react';
import s from './AppIcon.module.scss';

type AppIconProps = {
  Svg: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
};

export const AppIcon = ({ Svg, className }: AppIconProps) => (
  <Svg className={[s.appicon, className].filter(Boolean).join(' ')} />
);
