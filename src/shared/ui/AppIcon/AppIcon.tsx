import type { ComponentType, SVGProps } from 'react';
import s from './AppIcon.module.scss';

interface AppIconProps {
  Svg: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
}

export const AppIcon = ({ Svg, className }: AppIconProps) => (
  <Svg className={[s.appIcon, className].filter(Boolean).join(' ')} />
);
