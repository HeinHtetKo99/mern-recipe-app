import React from 'react'

export default function IngredientsList({ingredients}) {
  return (
    <div className='space-x-2 flex'>
        {ingredients.map((ingredient,i) => (
            <span className='text-gray-500 bg-gray-200 rounded-md px-2' key={i}>{ingredient}</span>
        ))}
    </div>
  )
}
