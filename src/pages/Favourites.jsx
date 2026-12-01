import React from 'react'
import { Link } from 'react-router-dom'

export default function Favourites({ favourites, removeFromFavourites }) {

  return (
    <div className='recipes-page'>

      <h1>My Favourite Recipes ❤️</h1>

      {favourites.length === 0 && (
        <p>You haven't added any favourites yet.</p>
      )}

      <div className='recipe-grid'>
        {favourites.map((meal) => (
          <div className='recipe-card' key={meal.idMeal}>

            <img src={meal.strMealThumb} alt={meal.strMeal} />

            <div className='recipe-info'>
              <h3>{meal.strMeal}</h3>
              <p>{meal.strArea}</p>

              <Link to={`/recipes/${meal.idMeal}`}>
                View Recipe
              </Link>

              <button onClick={() => removeFromFavourites(meal.idMeal)}>
                Remove from Favourites
              </button>

            </div>
          </div>
        ))}
      </div>

    </div>
  )
}