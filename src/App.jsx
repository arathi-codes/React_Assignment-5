import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import RecipeDetails from './pages/RecipeDetails'
import Favourites from './pages/Favourites'
import Recipes from './pages/Recipes'
import Navbar from './components/Navbar'
import './App.css'

export default function App() {

  const [favourites, setFavourites] = useState([])

  function addToFavourites(meal) {
    const alreadyAdded = favourites.some((item) => item.idMeal === meal.idMeal)

    if (!alreadyAdded) {
      setFavourites([...favourites, meal])
    }
  }

  function removeFromFavourites(id) {
    setFavourites(favourites.filter((meal) => meal.idMeal !== id))
  }

  return (
    <div>

      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />

        <Route
          path='/recipes'
          element={
            <Recipes
              favourites={favourites}
              addToFavourites={addToFavourites}
            />
          }
        />
        <Route path='/recipes/:id'
          element={
            <RecipeDetails favourites={favourites}
              addToFavourites={addToFavourites} />
          } />

        <Route
          path='/favourites'
          element={
            <Favourites
              favourites={favourites}
              removeFromFavourites={removeFromFavourites}
            />
          } />
      </Routes>

    </div>
  )
}
