import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function RecipeDetails({ favourites, addToFavourites }) {

  const { id } = useParams()
  const [meal, setMeal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)


  useEffect(() => {
    async function fetchRecipe() {
      try {

        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        setMeal(response.data.meals?.[0] || null)

      }
      catch (error) {
        setError(error.message)
      }
      finally {
        setLoading(false)
      }
    }

    fetchRecipe()

  }, [id])

  if (loading) return <h2>Loading recipe...</h2>
  if (error) return <h2>{error}</h2>
  if (!meal) return <h2>Recipe not found 😔</h2>


  const ingredients = []

  for (let i = 1; i <= 20; i++) {

    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]

    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`)
    }

  }
  return (
    <div className='details-page'>

      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h1>{meal.strMeal}</h1>
      <p>{meal.strCategory} | {meal.strArea}</p>
      <h2>Ingredients</h2>

      <ul>
        {ingredients.map((items, index) => (<li key={index}>{items}</li>))}
      </ul>

      <h2>Instructions</h2>
      <p>{meal.strInstructions}</p>

      <button
        onClick={() => addToFavourites(meal)}
        disabled={favourites.some((item) => item.idMeal === meal.idMeal)}
      >
        {favourites.some((item) => item.idMeal === meal.idMeal)
          ? 'Added to Favourites'
          : 'Save to Favourites'}
      </button>

    </div>
  )
}
