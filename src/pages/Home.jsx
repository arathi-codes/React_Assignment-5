import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className='home-page'>

      <div className='hero-section'>
        <h1>Discover Delicious Recipes</h1>

        <p>
          Explore amazing recipes, discover new flavours,
          and find your next favourite meal!
        </p>

        <Link to='/recipes'>
          Explore Recipes
        </Link>
      </div>

    </div>
  )
}