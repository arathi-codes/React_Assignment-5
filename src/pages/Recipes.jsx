import React, { useState } from 'react'
import useRecipes from '../hooks/useRecipes'
import RecipeCard from '../components/RecipeCard'

export default function Recipes({ favourites, addToFavourites }) {

  const [searchInput, setSearchInput] = useState("")
  const [query, setQuery] = useState('')

  const { data, loading, error } = useRecipes(query)

  function handleSearch(e) {
    e.preventDefault()
    setQuery(searchInput)
  }
  return (
    <div className='recipes-page'>

      <h1>Discover Recipes</h1>
      <p>Find something delicious to cook today!</p>

      <form onSubmit={handleSearch} className='search-form'>
        <input type='text'
          placeholder='Search recipes...'
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)} />

        <button type='submit'>Search</button>
      </form>

      {loading && <p>Loading recipes...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && data.length === 0 && <p>No recipes found.</p>}

      <div className='recipe-grid'>
        {data.map((meal) => (<RecipeCard
          key={meal.idMeal}
          meal={meal}
          favourites={favourites}
          addToFavourites={addToFavourites}
        />))}
      </div>
    </div>
  )
}
