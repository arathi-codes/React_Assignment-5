import React from 'react'
import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <div>
      
      <Link to = '/'>Home</Link>
      <Link to = "/recipes">Recipes</Link>
      <Link to = "/favourites">Favourites</Link>

    </div>
  )
}
