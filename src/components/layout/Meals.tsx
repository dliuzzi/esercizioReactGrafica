import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import MealItem from './MealItem';
import style from './Meals.module.css'

const MEALS = [
  {
    id: "m1",
    name: "Sushi",
    description: "Finest fish and veggies",
    price: 22.99
  },
  {
    id: "m2",
    name: "Schnitzel",
    description: "A german specialty!",
    price: 16.5
  },
  {
    id: "m3",
    name: "Barbecue Burger",
    description: "American, raw, meaty",
    price: 12.99
  },
  {
    id: "m4",
    name: "Green Bowl",
    description: "Healthy...and green...",
    price: 18.99
  }
];

export default function Meals() {
  const { theme } = useContext(ThemeContext);
  
  const mealsList = MEALS.map((meal) => (
    <MealItem
      key={meal.id}
      id={meal.id}
      name={meal.name}
      description={meal.description}
      price={meal.price}
    />
  ));
  
  return (
    <div className={`${style.card} ${style[theme]}`}>
      <ul>{mealsList}</ul>
    </div>
  )
}
