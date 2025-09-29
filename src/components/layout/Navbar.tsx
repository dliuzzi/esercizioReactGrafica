import CartButton from './CartButton'
import style from './Navbar.module.css'

export default function Header() {
  return (
    <div className={style.header}>
      <div>
        <h1>React Meal</h1>
      </div>
      <div>
        <CartButton></CartButton>
      </div>
    </div>
  )
}
