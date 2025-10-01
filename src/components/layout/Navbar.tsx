import { NavLink } from 'react-router-dom'
import CartButton from './CartButton'
import style from './Navbar.module.css'
import { useContext } from 'react'
import { UserContext } from '../contexts/UserContext'
import { ThemeContext } from '../contexts/ThemeContext'

const LINKS = [
    {
        to: "/",
        text: "Home",
    },
    {
        to: "/merch",
        text: "Merch",
    },
]

export default function Navbar() {
  const { user, logout } = useContext(UserContext)
  const { toggleTheme } = useContext(ThemeContext)

  const links = [...LINKS]

  if (!user) {
    links.push({
      to: "/login",
      text: "Login",
    })
  } else {
    links.push({
      to: "/profile",
      text: "Profile",
    })
  }

  const navlinks = links.map((link) => {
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
        {navlinks}
        {user && <a onClick={logout}>Logout</a>}
        <a onClick={toggleTheme}>Cambia tema</a>
        {user && <span className={style.user}>Ciao, {user.name}!</span>}
      </div>
      <div>
        <CartButton></CartButton>
      </div>
    </div>
  )
}
