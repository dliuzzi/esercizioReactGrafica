import image from '../../assets/meals.2971f633.jpg'
import style from './Image.module.css'

export default function Image() {
  return (
    <div className={style.imgContainer}>
      <img className={style.image} src={image} />
    </div>
  )
}
