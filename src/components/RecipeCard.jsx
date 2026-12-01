import React from 'react'
import { Link } from 'react-router-dom'

export default function RecipeCard({ meal, favourites, addToFavourites }) {

  const alreadyAdded = favourites.some(
    (item) => item.idMeal === meal.idMeal
  )

  return (
    <div className='recipe-card'>
      <img src={meal.strMealThumb} alt={meal.strMeal} />

      <div className='recipe-info'>
        <h3>{meal.strMeal}</h3>
        <p>{meal.strArea}</p>

        <Link to={`/recipes/${meal.idMeal}`}>View Recipe</Link>

        <button
          onClick={() => addToFavourites(meal)}
          disabled={alreadyAdded}
        >
          {alreadyAdded ? 'Added to Favourites' : 'Save to Favourites'}
        </button>

      </div>
    </div>
  )
}