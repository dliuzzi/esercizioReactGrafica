import { NavLink } from 'react-router-dom'
import CartButton from './CartButton'
import style from './Navbar.module.css'

const LINKS = [
    {
        to: "/",
        text: "Home",
    },
    {
        to: "/merch",
        text: "Merch",
    },
    {
        to: "/profile",
        text: "Profile",
    },
    {
        to: "/login",
        text: "Login",
    },
]

export default function Navbar() {
  const links = LINKS.map((link) => {
    return (
      <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? `${style.active}` : ""}>
        {link.text}
      </NavLink>
    )
  })
  return (
    <div className={style.header}>
      <div>
        <h1>React Meal</h1>
      </div>
      <div>
        {links}
      </div>
      <div>
        <CartButton></CartButton>
      </div>
    </div>
  )
}
