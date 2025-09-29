import style from './CartButton.module.css'

export default function Header() {
  return (
    <button className={style.button}>
      <i className={style.icon + " fa-solid fa-basket-shopping-simple fa-xl"}></i>
      <h2>Your Cart</h2>
      <span className={style.badge}>3</span>
    </button>
  )
}
