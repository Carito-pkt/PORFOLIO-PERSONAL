import type { MenuType } from "../types/menuType"
import '../styles/nanvar.css'

type NavProps = {
    items: MenuType[]
}

export const Nanvar = ({ items }: NavProps) => {
    return (
        <div className="container__header">
            <nav className="header__nav">
                <ul className="nav__elements">
                    {items.map((item) =>
                        <li key={item.href} className="elements__items">
                            <a href={item.href}>{item.label}</a>
                        </li>
                    )}
                </ul>
            </nav>
        </div>
    )
}