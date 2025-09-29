import style from './MealItem.module.css'

interface MealItemProps {
    id: string,
    name: string,
    description: string,
    price: number
}

export default function MealItem(props: MealItemProps) {
  return (
    <li className={style.container}>
        <div className={style.left}>
            <h3>{props.name}</h3>
            <i>{props.description}</i>
            <h3 className={style.price}>${props.price}</h3>
        </div>
        <div className={style.right}>
            <button>Add</button>
        </div>
    </li>
  )
}
