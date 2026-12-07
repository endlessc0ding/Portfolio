import type { ComponentType, SVGProps } from 'react';
import s from './Skills.module.scss';
import Html from '@/shared/assets/skills/html.svg?react';
import Css from '@/shared/assets/skills/css.svg?react';
import Js from '@/shared/assets/skills/js.svg?react';
import React from '@/shared/assets/skills/react.svg?react';
import Redux from '@/shared/assets/skills/redux.svg?react';
import Bootstrap from '@/shared/assets/skills/bootstrap.svg?react';
import Sass from '@/shared/assets/skills/sass.svg?react';
import Tailwind from '@/shared/assets/skills/tailwind.svg?react';
import Git from '@/shared/assets/skills/git.svg?react';
import Greensock from '@/shared/assets/skills/greensock.svg?react';
import Vscode from '@/shared/assets/skills/vscode.svg?react';
import Github from '@/shared/assets/skills/github.svg?react';
import { AppIcon } from '@/shared/ui/AppIcon/AppIcon';
import { AppTitle } from '@/shared/ui/AppTitle/AppTitle';

interface SkillsProps {
  className?: string;
}

const skillsItems: ComponentType<SVGProps<SVGSVGElement>>[] = [
  Html,
  Css,
  Js,
  React,
  Redux,
  Bootstrap,
  Sass,
  Tailwind,
  Git,
  Greensock,
  Vscode,
  Github,
];

export const Skills = ({ className }: SkillsProps) => (
  <section className={[s.skills, className].filter(Boolean).join(' ')}>
    <AppTitle title="My Tech Stack" />
    <div className={s.list}>
      {skillsItems.map((Skill, i) => (
        <span className={s.item} key={i}>
          <AppIcon Svg={Skill} />
        </span>
      ))}
    </div>
  </section>
);
