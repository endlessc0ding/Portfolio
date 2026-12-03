import s from './Header.module.scss'

type HeaderProps = {
  classNames?: string
}
const navLinks = ["Home", "Projects", "Contacts",]
export const Header = ({ classNames }: HeaderProps) => {
  return (
    <div className={[s.header, classNames].filter(Boolean).join(' ')}>
      <div>logo</div>
      <nav className={s.nav}>
        {navLinks.map((nL, i) => {
          return (
            <li key={i}>{nL}</li>
          )
        })}
      </nav>
    </div>
  )
}
