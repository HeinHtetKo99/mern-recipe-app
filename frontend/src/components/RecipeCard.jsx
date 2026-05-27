import React from 'react'
import IngredientsList from './IngredientsList'
import axios from '../helpers/axios.js'
import { toast } from 'react-toastify'
import { Link } from 'react-router'

export default function RecipeCard({ recipe, deleteRecipe }) {
  let handleDelete = async (id) => {
    try {
      let response = await axios.delete(`api/recipes/${id}`);
      if (response.status === 200) {
        toast.success('Recipe deleted successfully');
        deleteRecipe(id);
      }
    } catch (error) {
      toast.error('Failed to delete recipe');
    }
  }

  return (
    <div className='space-y-4'>
      <div className='space-y-2 bg-gray-500 p-4 rounded-md' key={recipe._id}>
        <img src={import.meta.env.VITE_API_URL + '/' + recipe.photo} alt={recipe.title} className='w-30 h-30 object-contain rounded-md mx-auto' />
        <div className="flex justify-between">
          <h3 className="text-2xl font-bold text-blue-300">{recipe.title}</h3>
          <div className='flex space-x-2'>
            <Link to={`/edit-recipe/${recipe._id}`} className='bg-blue-500 text-white px-4 py-2 rounded-md'>Edit</Link>
            <button className='bg-red-500 text-white px-4 py-2 rounded-md' onClick={() => handleDelete(recipe._id)}>Delete</button>
          </div>
        </div>
        <p>Description</p>
        <p>{recipe.description}</p>
        <div className='space-x-2 flex'>
          <span>Ingredients</span>
          <IngredientsList ingredients={recipe.ingredients} />
        </div>
        <span className='text-white text-sm'>Published at: {recipe.createdAt}</span>
      </div>
    </div>
  )
}
