import s from './Skills.module.scss';
import Html from '@/shared/assets/skills/html.svg';
import Css from '@/shared/assets/skills/css.svg';
import Js from '@/shared/assets/skills/js.svg';
import React from '@/shared/assets/skills/react.svg';
import Redux from '@/shared/assets/skills/redux.svg';
import Bootstrap from '@/shared/assets/skills/bootstrap.svg';
import Sass from '@/shared/assets/skills/bootstrap.svg';
import Tailwind from '@/shared/assets/skills/tailwind.svg';
import Git from '@/shared/assets/skills/git.svg';
import Greensock from '@/shared/assets/skills/greensock.svg';
import Vscode from '@/shared/assets/skills/vscode.svg';
import Github from '@/shared/assets/skills/github.svg';

type SkillsProps = {
  classNames?: string;
};
const skillsItems = [
  <Html />,
  <Css />,
  <Js />,
  <React />,
  <Redux />,
  <Bootstrap />,
  <Tailwind />,
  <Sass />,
  <Git />,
  <Greensock />,
  <Vscode />,
  <Github />,
];
export const Skills = ({ classNames }: SkillsProps) => {
  return (
    <div className={[s.skills, classNames].filter(Boolean).join(' ')}>
      <div className={s.list}>
        {skillsItems.map((skill, i) => {
          return (
            <span className={s.item} key={i}>
              {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
};
